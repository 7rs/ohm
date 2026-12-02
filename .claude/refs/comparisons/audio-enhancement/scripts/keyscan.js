const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

function readZip(buf) {
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 70000); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) return [];
  const count = buf.readUInt16LE(eocd + 10);
  let off = buf.readUInt32LE(eocd + 16);
  const entries = [];
  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(off) !== 0x02014b50) break;
    const method = buf.readUInt16LE(off + 10);
    const csize = buf.readUInt32LE(off + 20);
    const nlen = buf.readUInt16LE(off + 28);
    const elen = buf.readUInt16LE(off + 30);
    const clen = buf.readUInt16LE(off + 32);
    const lho = buf.readUInt32LE(off + 42);
    const name = buf.toString('utf8', off + 46, off + 46 + nlen);
    entries.push({ name, method, csize, lho });
    off += 46 + nlen + elen + clen;
  }
  return entries.map(e => ({
    name: e.name,
    data: () => {
      const l = e.lho;
      const ln = buf.readUInt16LE(l + 26);
      const le = buf.readUInt16LE(l + 28);
      const start = l + 30 + ln + le;
      const raw = buf.subarray(start, start + e.csize);
      return e.method === 0 ? raw : zlib.inflateRawSync(raw);
    },
  }));
}

const KEYMAP_OWNERS = new Set([
  'net/minecraft/client/KeyMapping',
  'net/minecraft/client/ToggleKeyMapping',
]);

function parseClass(buf) {
  if (buf.readUInt32BE(0) !== 0xCAFEBABE) return null;
  let p = 8;
  const cpCount = buf.readUInt16BE(p); p += 2;
  const cp = new Array(cpCount);
  for (let i = 1; i < cpCount; i++) {
    const tag = buf[p++];
    switch (tag) {
      case 1: { const len = buf.readUInt16BE(p); cp[i] = { t: 1, v: buf.toString('utf8', p + 2, p + 2 + len) }; p += 2 + len; break; }
      case 3: cp[i] = { t: 3, v: buf.readInt32BE(p) }; p += 4; break;
      case 4: cp[i] = { t: 4 }; p += 4; break;
      case 5: cp[i] = { t: 5 }; p += 8; i++; break;
      case 6: cp[i] = { t: 6 }; p += 8; i++; break;
      case 7: cp[i] = { t: 7, a: buf.readUInt16BE(p) }; p += 2; break;
      case 8: cp[i] = { t: 8, a: buf.readUInt16BE(p) }; p += 2; break;
      case 9: case 10: case 11: cp[i] = { t: tag, a: buf.readUInt16BE(p), b: buf.readUInt16BE(p + 2) }; p += 4; break;
      case 12: cp[i] = { t: 12, a: buf.readUInt16BE(p), b: buf.readUInt16BE(p + 2) }; p += 4; break;
      case 15: cp[i] = { t: 15 }; p += 3; break;
      case 16: cp[i] = { t: 16 }; p += 2; break;
      case 17: case 18: cp[i] = { t: tag }; p += 4; break;
      case 19: case 20: cp[i] = { t: tag }; p += 2; break;
      default: return null;
    }
  }
  const utf = i => cp[i] && cp[i].v;
  const cls = i => utf(cp[i].a);
  const nat = i => ({ name: utf(cp[i].a), desc: utf(cp[i].b) });
  const ref = i => { const e = cp[i]; return { owner: cls(e.a), ...nat(e.b) }; };
  p += 6;
  const ic = buf.readUInt16BE(p); p += 2 + ic * 2;
  const skipAttrs = () => { const n = buf.readUInt16BE(p); p += 2; for (let k = 0; k < n; k++) { const len = buf.readUInt32BE(p + 2); p += 6 + len; } };
  const fc = buf.readUInt16BE(p); p += 2;
  for (let k = 0; k < fc; k++) { p += 6; skipAttrs(); }
  const mc = buf.readUInt16BE(p); p += 2;
  const results = [];
  for (let k = 0; k < mc; k++) {
    const mname = utf(buf.readUInt16BE(p + 2));
    p += 6;
    const an = buf.readUInt16BE(p); p += 2;
    for (let a = 0; a < an; a++) {
      const aname = utf(buf.readUInt16BE(p));
      const alen = buf.readUInt32BE(p + 2);
      const body = p + 6;
      if (aname === 'Code') {
        const clen = buf.readUInt32BE(body + 4);
        const cs = body + 8;
        decode(buf, cs, cs + clen, cp, utf, cls, ref, mname, results);
      }
      p = body + alen;
    }
  }
  return results;
}

function decode(buf, s, e, cp, utf, cls, ref, mname, results) {
  const ev = [];
  const newStack = [];
  let pc = s;
  while (pc < e) {
    const op = buf[pc];
    let len = 1;
    if (op >= 0x02 && op <= 0x08) { ev.push({ k: 'int', v: op - 3 }); }
    else if (op === 0x10) { ev.push({ k: 'int', v: buf.readInt8(pc + 1) }); len = 2; }
    else if (op === 0x11) { ev.push({ k: 'int', v: buf.readInt16BE(pc + 1) }); len = 3; }
    else if (op === 0x12 || op === 0x13) {
      const idx = op === 0x12 ? buf[pc + 1] : buf.readUInt16BE(pc + 1);
      const c = cp[idx];
      if (c && c.t === 8) ev.push({ k: 'str', v: utf(c.a) });
      else if (c && c.t === 3) ev.push({ k: 'int', v: c.v });
      len = op === 0x12 ? 2 : 3;
    }
    else if (op === 0x14) len = 3;
    else if ((op >= 0x15 && op <= 0x19) || (op >= 0x36 && op <= 0x3a) || op === 0xa9 || op === 0xbc) len = 2;
    else if (op === 0x84) len = 3;
    else if (op >= 0x99 && op <= 0xa8) len = 3;
    else if (op === 0xaa) {
      let q = (pc + 4) & ~3; q = q - 0; const base = pc + 1; let pad = (4 - ((pc + 1 - s) % 4)) % 4; q = pc + 1 + pad;
      const lo = buf.readInt32BE(q + 4), hi = buf.readInt32BE(q + 8);
      len = (q + 12 + (hi - lo + 1) * 4) - pc;
    }
    else if (op === 0xab) {
      let pad = (4 - ((pc + 1 - s) % 4)) % 4; const q = pc + 1 + pad;
      const np = buf.readInt32BE(q + 4);
      len = (q + 8 + np * 8) - pc;
    }
    else if (op >= 0xb2 && op <= 0xb5) {
      if (op === 0xb2) { const r = ref(buf.readUInt16BE(pc + 1)); ev.push({ k: 'gs', owner: r.owner, name: r.name }); }
      len = 3;
    }
    else if (op === 0xb6 || op === 0xb7 || op === 0xb8) {
      const r = ref(buf.readUInt16BE(pc + 1));
      if (op === 0xb7 && r.name === '<init>') {
        const idx = newStack.map(n => n.owner).lastIndexOf(r.owner);
        if (idx >= 0) {
          const ni = newStack[idx];
          newStack.splice(idx, 1);
          if (KEYMAP_OWNERS.has(r.owner) || /KeyMapping|KeyBind|Keybind/i.test(r.owner)) {
            const region = ev.slice(ni.at);
            const strs = region.filter(x => x.k === 'str').map(x => x.v);
            const ints = region.filter(x => x.k === 'int').map(x => x.v);
            const gs = region.filter(x => x.k === 'gs').map(x => x.owner.split('/').pop() + '.' + x.name);
            results.push({ owner: r.owner, desc: r.desc, method: mname, strs, ints, gs });
          }
        }
      }
      ev.push({ k: 'call' });
      len = 3;
    }
    else if (op === 0xb9 || op === 0xba) len = 5;
    else if (op === 0xbb) {
      const owner = cls(buf.readUInt16BE(pc + 1));
      newStack.push({ owner, at: ev.length });
      len = 3;
    }
    else if (op === 0xbd || op === 0xc0 || op === 0xc1) len = 3;
    else if (op === 0xc4) { len = buf[pc + 1] === 0x84 ? 6 : 4; }
    else if (op === 0xc5) len = 4;
    else if (op === 0xc6 || op === 0xc7) len = 3;
    else if (op === 0xc8 || op === 0xc9) len = 5;
    pc += len;
  }
}

function scanJar(file, label, out) {
  let buf;
  try { buf = fs.readFileSync(file); } catch { return; }
  const entries = readZip(buf);
  for (const en of entries) {
    if (en.name.endsWith('.class')) {
      let d;
      try { d = en.data(); } catch { continue; }
      if (d.indexOf('KeyMapping') < 0 && d.indexOf('Keybind') < 0 && d.indexOf('KeyBind') < 0) continue;
      let r;
      try { r = parseClass(d); } catch { continue; }
      if (!r) continue;
      for (const x of r) out.push({ jar: label, cls: en.name, ...x });
    } else if (/^META-INF\/(jarjar|jars)\/.*\.jar$/.test(en.name)) {
      let d; try { d = en.data(); } catch { continue; }
      const tmp = path.join(process.env.TMPDIR || require('os').tmpdir(), 'nested-' + path.basename(en.name));
      fs.writeFileSync(tmp, d);
      scanJar(tmp, label + '!' + path.basename(en.name), out);
      try { fs.unlinkSync(tmp); } catch {}
    }
  }
}

const dir = process.argv[2];
const out = [];
for (const f of fs.readdirSync(dir)) {
  if (f.endsWith('.jar')) scanJar(path.join(dir, f), f, out);
}
fs.writeFileSync(process.argv[3], JSON.stringify(out));
console.log('records', out.length);
