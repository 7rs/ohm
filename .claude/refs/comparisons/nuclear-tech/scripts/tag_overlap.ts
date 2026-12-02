import { inflateRawSync } from "node:zlib";
import { readFileSync, writeFileSync } from "node:fs";
import { basename } from "node:path";

const dec = new TextDecoder("utf-8");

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

const isTag = (n: string) => /^data\/(forge|c|minecraft)\/tags\/(items|blocks)\/.*\.json$/.test(n);
const tags = new Map<string, Map<string, Set<string>>>();

const [outFile, ...jars] = process.argv.slice(2);
for (const j of jars) {
  let files: Record<string, Uint8Array>;
  try { files = unzip(new Uint8Array(readFileSync(j)), isTag); } catch (e) { console.error("skip", basename(j), String(e)); continue; }
  for (const [name, raw] of Object.entries(files)) {
    const m = name.match(/^data\/(forge|c|minecraft)\/tags\/((items|blocks)\/.*)\.json$/);
    if (!m) continue;
    const tagId = `${m[1]}:${m[2].replace(/^(items|blocks)\//, "")}` + ` [${m[3]}]`;
    let j2: any;
    try { j2 = JSON.parse(dec.decode(raw).replace(/^﻿/, "")); } catch { continue; }
    if (!Array.isArray(j2.values)) continue;
    const jar = basename(j);
    for (const v of j2.values) {
      const id = typeof v === "string" ? v : v && v.id ? v.id : "";
      if (!id || id.startsWith("#")) continue;
      const t = tags.get(tagId) ?? new Map<string, Set<string>>();
      const s = t.get(jar) ?? new Set<string>();
      s.add(id);
      t.set(jar, s);
      tags.set(tagId, t);
    }
  }
}

const cand = process.env.CAND ?? "hbm_m-0.2.1-alpha+1.20.1-forge.jar";
const lines: string[] = ["tag\tjars_with_values\tcandidate_values\tother_jars\tother_values_sample"];
let shared = 0;
for (const [tag, byJar] of [...tags.entries()].sort()) {
  const c = byJar.get(cand);
  if (!c) continue;
  const others = [...byJar.entries()].filter(([j]) => j !== cand);
  if (others.length === 0) continue;
  shared++;
  const sample = others.flatMap(([, s]) => [...s]).slice(0, 6).join(" ");
  lines.push([tag, byJar.size, [...c].slice(0, 6).join(" ") + (c.size > 6 ? ` (+${c.size - 6})` : ""), others.map(([j]) => j).join(" ; "), sample].join("\t"));
}
writeFileSync(outFile, lines.join("\n") + "\n");
console.log("tags with candidate values:", [...tags.values()].filter((b) => b.has(cand)).length, "tags shared with another jar:", shared);
