import { inflateRawSync } from "node:zlib";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";

type Ann = { type: string; vals: Record<string, any> };
type Row = { jar: string; mixin: string; side: string; target: string; ann: string; methods: string[]; ats: string[] };

const dec = new TextDecoder("utf-8");
const REDIRECTS = new Set(["Redirect", "ModifyConstant"]);

function unzip(data: Uint8Array, filter: (name: string) => boolean): Record<string, Uint8Array> {
  const dv = new DataView(data.buffer, data.byteOffset, data.byteLength);
  let eocd = -1;
  for (let i = data.length - 22; i >= Math.max(0, data.length - 65557); i--) {
    if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error("no end of central directory");
  const count = dv.getUint16(eocd + 10, true);
  let p = dv.getUint32(eocd + 16, true);
  const out: Record<string, Uint8Array> = {};
  for (let i = 0; i < count; i++) {
    if (dv.getUint32(p, true) !== 0x02014b50) break;
    const method = dv.getUint16(p + 10, true);
    const csize = dv.getUint32(p + 20, true);
    const nlen = dv.getUint16(p + 28, true);
    const xlen = dv.getUint16(p + 30, true);
    const clen = dv.getUint16(p + 32, true);
    const loff = dv.getUint32(p + 42, true);
    const name = dec.decode(data.subarray(p + 46, p + 46 + nlen));
    p += 46 + nlen + xlen + clen;
    if (!filter(name)) continue;
    const start = loff + 30 + dv.getUint16(loff + 26, true) + dv.getUint16(loff + 28, true);
    const raw = data.subarray(start, start + csize);
    if (method === 0) out[name] = raw;
    else if (method === 8) out[name] = new Uint8Array(inflateRawSync(raw));
  }
  return out;
}

function parseClass(buf: Uint8Array) {
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  let p = 8;
  const n = dv.getUint16(p); p += 2;
  const utf: Record<number, string> = {};
  for (let i = 1; i < n; i++) {
    const tag = buf[p++];
    switch (tag) {
      case 1: { const l = dv.getUint16(p); p += 2; utf[i] = dec.decode(buf.subarray(p, p + l)); p += l; break; }
      case 3: case 4: p += 4; break;
      case 5: case 6: p += 8; i++; break;
      case 7: case 8: case 16: case 19: case 20: p += 2; break;
      case 9: case 10: case 11: case 12: case 17: case 18: p += 4; break;
      case 15: p += 3; break;
      default: throw new Error("bad constant tag " + tag);
    }
  }
  p += 6;
  const ic = dv.getUint16(p); p += 2 + ic * 2;

  function elem(): any {
    const tag = String.fromCharCode(buf[p++]);
    switch (tag) {
      case "s": case "c": { const v = utf[dv.getUint16(p)]; p += 2; return v; }
      case "e": { p += 2; const v = utf[dv.getUint16(p)]; p += 2; return v; }
      case "@": return ann();
      case "[": { const c = dv.getUint16(p); p += 2; const a: any[] = []; for (let i = 0; i < c; i++) a.push(elem()); return a; }
      default: p += 2; return null;
    }
  }
  function ann(): Ann {
    const type = utf[dv.getUint16(p)]; p += 2;
    const c = dv.getUint16(p); p += 2;
    const vals: Record<string, any> = {};
    for (let i = 0; i < c; i++) {
      const name = utf[dv.getUint16(p)]; p += 2;
      vals[name] = elem();
    }
    return { type, vals };
  }
  function attrs(): Ann[] {
    const out: Ann[] = [];
    const ac = dv.getUint16(p); p += 2;
    for (let i = 0; i < ac; i++) {
      const name = utf[dv.getUint16(p)]; p += 2;
      const len = dv.getUint32(p); p += 4;
      const end = p + len;
      if (name === "RuntimeInvisibleAnnotations" || name === "RuntimeVisibleAnnotations") {
        const c = dv.getUint16(p); p += 2;
        for (let k = 0; k < c; k++) out.push(ann());
      }
      p = end;
    }
    return out;
  }
  const fc = dv.getUint16(p); p += 2;
  for (let i = 0; i < fc; i++) { p += 6; attrs(); }
  const mc = dv.getUint16(p); p += 2;
  const methods: { name: string; anns: Ann[] }[] = [];
  for (let i = 0; i < mc; i++) {
    const name = utf[dv.getUint16(p + 2)];
    p += 6;
    methods.push({ name, anns: attrs() });
  }
  const classAnns = attrs();
  return { methods, classAnns };
}

function descToName(d: string) {
  let s = String(d);
  if (s.startsWith("L") && s.endsWith(";")) s = s.slice(1, -1);
  return s.replace(/\//g, ".");
}

function methodName(s: string) {
  return String(s).replace(/^L[^;]*;/, "").replace(/\(.*$/, "").trim();
}

function scanJar(bytes: Uint8Array, label: string, depth: number, rows: Row[]) {
  const meta = unzip(bytes, (n) => (!n.includes("/") && n.endsWith(".json")) || n === "META-INF/MANIFEST.MF" || n === "META-INF/mods.toml" || /^META-INF\/(jarjar|jars)\/.*\.jar$/.test(n));
  const cfgs = new Map<string, string>();
  const toml = meta["META-INF/mods.toml"] ? dec.decode(meta["META-INF/mods.toml"]) : "";
  for (const m of toml.matchAll(/mixins\s*=\s*\[([^\]]*)\]/g)) for (const q of m[1].matchAll(/"([^"]+)"/g)) cfgs.set(q[1], "");
  for (const m of toml.matchAll(/\[\[mixins\]\][^\[]*?config\s*=\s*"([^"]+)"/g)) cfgs.set(m[1], "");
  const mf = meta["META-INF/MANIFEST.MF"];
  if (mf) {
    const t = dec.decode(mf).replace(/\r?\n /g, "");
    const m = t.match(/^MixinConfigs:\s*(.+)$/m);
    if (m) for (const x of m[1].split(",")) cfgs.set(x.trim(), "");
  }
  const wanted = new Map<string, { mixin: string; side: string }>();
  for (const c of cfgs.keys()) {
    const raw = meta[c];
    if (!raw) continue;
    let j: any;
    try { j = JSON.parse(dec.decode(raw).replace(/^﻿/, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "")); } catch { continue; }
    const pkg = String(j.package ?? "").replace(/\./g, "/");
    const client = new Set<string>(j.client ?? []);
    const server = new Set<string>(j.server ?? []);
    for (const m of [...(j.mixins ?? []), ...client, ...server]) {
      const path = (pkg ? pkg + "/" : "") + String(m).replace(/\./g, "/") + ".class";
      const side = client.has(m) ? "client" : server.has(m) ? "server" : "common";
      wanted.set(path, { mixin: (j.package ? j.package + "." : "") + m, side });
    }
  }
  if (wanted.size > 0) {
    const classes = unzip(bytes, (n) => wanted.has(n));
    for (const [path, info] of wanted) {
      const cb = classes[path];
      if (!cb) continue;
      let pc;
      try { pc = parseClass(cb); } catch { continue; }
      const mx = pc.classAnns.find((a) => a.type === "Lorg/spongepowered/asm/mixin/Mixin;");
      if (!mx) continue;
      const targets: string[] = [];
      for (const v of mx.vals.value ?? []) targets.push(descToName(v));
      for (const v of mx.vals.targets ?? []) targets.push(String(v).replace(/\//g, "."));
      for (const t of targets) {
        for (const me of pc.methods) {
          for (const a of me.anns) {
            if (!a.type.startsWith("Lorg/spongepowered/asm/mixin/injection/") && !a.type.startsWith("Lcom/llamalad7/mixinextras/") && a.type !== "Lorg/spongepowered/asm/mixin/Overwrite;") continue;
            const ann = a.type.replace(/^L.*\//, "").replace(/;$/, "");
            const methods = a.type === "Lorg/spongepowered/asm/mixin/Overwrite;" ? [me.name] : ((a.vals.method ?? []) as any[]).map((x) => methodName(String(x)));
            const atv = a.vals.at;
            const atl: any[] = Array.isArray(atv) ? atv : atv ? [atv] : [];
            const ats = atl.map((x: any) => (x && x.vals ? String(x.vals.target ?? x.vals.value ?? "") : "")).filter(Boolean);
            rows.push({ jar: label, mixin: info.mixin, side: info.side, target: t, ann, methods, ats });
          }
        }
      }
    }
  }
  if (depth < 3) {
    for (const name of Object.keys(meta).filter((n) => /^META-INF\/(jarjar|jars)\/.*\.jar$/.test(n))) {
      try { scanJar(meta[name], label + ">" + basename(name), depth + 1, rows); } catch { }
    }
  }
}

function writeRows(rows: Row[], out: string) {
  const esc = (s: string) => s.replace(/[\t\r\n]/g, " ");
  const lines = ["jar\tmixin\tside\ttarget\tann\tmethods\tats"];
  for (const r of rows) lines.push([r.jar, r.mixin, r.side, r.target, r.ann, r.methods.join("|"), r.ats.join("|")].map(esc).join("\t"));
  writeFileSync(out, lines.join("\n") + "\n");
}

function readRows(file: string): Row[] {
  const lines = readFileSync(file, "utf8").split("\n").slice(1).filter((l) => l.length > 0);
  return lines.map((l) => {
    const [jar, mixin, side, target, ann, methods, ats] = l.split("\t");
    return { jar, mixin, side, target, ann, methods: methods ? methods.split("|") : [], ats: ats ? ats.split("|") : [] };
  });
}

function compare(rowsFile: string, cand: string, outFile: string) {
  const rows = readRows(rowsFile);
  const isCand = (j: string) => j === cand || j.startsWith(cand + ">");
  const candRows = rows.filter((r) => isCand(r.jar));
  const others = rows.filter((r) => !isCand(r.jar));
  const byTarget = new Map<string, Row[]>();
  for (const o of others) { const a = byTarget.get(o.target) ?? []; a.push(o); byTarget.set(o.target, a); }
  const hard: string[] = [];
  const diffCall: string[] = [];
  const perJar = new Map<string, { hard: number; shared: number }>();
  const bump = (j: string, k: "hard" | "shared") => { const e = perJar.get(j) ?? { hard: 0, shared: 0 }; e[k]++; perJar.set(j, e); };
  const seen = new Set<string>();
  for (const c of candRows) {
    for (const m of c.methods) {
      for (const o of byTarget.get(c.target) ?? []) {
        if (isCand(o.jar) || !o.methods.includes(m)) continue;
        const key = [c.jar, c.mixin, c.ann, c.target, m, o.jar, o.mixin, o.ann].join("#");
        if (seen.has(key)) continue;
        seen.add(key);
        const desc = `${c.target}.${m} | cand ${c.ann} ${c.mixin} at=[${c.ats.join(" ; ")}] | ${o.jar} ${o.ann} ${o.mixin} at=[${o.ats.join(" ; ")}]`;
        if (c.ann === "Overwrite" || o.ann === "Overwrite") { hard.push("OVERWRITE " + desc); bump(o.jar, "hard"); continue; }
        if (REDIRECTS.has(c.ann) && REDIRECTS.has(o.ann)) {
          const sameCall = c.ats.length === 0 && o.ats.length === 0 ? true : c.ats.some((x) => o.ats.includes(x));
          if (sameCall) { hard.push("REDIRECT-SAME-CALL " + desc); bump(o.jar, "hard"); } else { diffCall.push("redirect-same-method-other-call " + desc); }
          continue;
        }
        bump(o.jar, "shared");
      }
    }
  }
  const lines: string[] = [];
  lines.push(`candidate rows: ${candRows.length}; installed rows: ${others.length}; jars: ${new Set(others.map((o) => o.jar)).size}`);
  lines.push(`hard conflicts: ${hard.length}; same method with a different call (Redirect/ModifyConstant): ${diffCall.length}; shared hooks (counted per installed jar only): ${[...perJar.values()].reduce((a, e) => a + e.shared, 0)}`);
  lines.push("--- hard conflicts");
  lines.push(...(hard.length ? hard : ["none"]));
  lines.push("--- same method, different call (not hard)");
  lines.push(...(diffCall.length ? diffCall : ["none"]));
  lines.push("--- per installed jar (hard, shared)");
  for (const [j, e] of [...perJar.entries()].sort((a, b) => b[1].shared - a[1].shared)) lines.push(`${j}\t${e.hard}\t${e.shared}`);
  writeFileSync(outFile, lines.join("\n") + "\n");
  console.log(lines.slice(0, 2).join("\n"));
}

const [mode, a, b, c] = process.argv.slice(2);
if (mode === "scan") {
  const rows: Row[] = [];
  const jars = process.argv.slice(4);
  for (const j of jars) {
    try { scanJar(new Uint8Array(readFileSync(j)), basename(j), 0, rows); } catch (e) { console.error("skip", basename(j), String(e)); }
  }
  writeRows(rows, a);
  console.log("scanned", jars.length, "jars,", rows.length, "rows");
} else if (mode === "compare") {
  compare(a, b, c);
} else {
  console.log("usage: bun run mixin_scan.ts scan <rows.tsv> <jar>... | compare <rows.tsv> <candidate jar file name> <out.txt>");
}
