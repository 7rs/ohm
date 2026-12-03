// usage: bun memref.js <candidate.jar> <prefix> <target.jar>...   reads class files as data only
const fs = require('fs'), zlib = require('zlib'), path = require('path');
const src = fs.readFileSync('C:/Users/taiko/w/ohm/refs/comparisons/audio-enhancement/scripts/keyscan.js', 'utf8').split('const KEYMAP_OWNERS')[0].replace(/const fs[^\n]*\n|const path[^\n]*\n|const zlib[^\n]*\n/g, '');
eval(src);
function parse(buf) {
  let p = 8; const n = buf.readUInt16BE(p); p += 2; const cp = new Array(n);
  for (let i = 1; i < n; i++) { const t = buf[p++];
    switch (t) { case 1: { const l = buf.readUInt16BE(p); cp[i] = { t, s: buf.toString('utf8', p + 2, p + 2 + l) }; p += 2 + l; break; }
      case 3: case 4: p += 4; break; case 5: case 6: p += 8; i++; break;
      case 7: case 8: case 16: case 19: case 20: cp[i] = { t, a: buf.readUInt16BE(p) }; p += 2; break;
      case 9: case 10: case 11: case 12: case 17: case 18: cp[i] = { t, a: buf.readUInt16BE(p), b: buf.readUInt16BE(p + 2) }; p += 4; break;
      case 15: p += 3; break; default: throw new Error('tag ' + t); } }
  const u = i => cp[i].s;
  p += 2; const self = u(cp[buf.readUInt16BE(p)].a); p += 2; const sup = buf.readUInt16BE(p) ? u(cp[buf.readUInt16BE(p)].a) : null; p += 2;
  const ni = buf.readUInt16BE(p); p += 2; const ifs = []; for (let i = 0; i < ni; i++) { ifs.push(u(cp[buf.readUInt16BE(p)].a)); p += 2; }
  function skipAttrs() { const c = buf.readUInt16BE(p); p += 2; for (let i = 0; i < c; i++) { const len = buf.readUInt32BE(p + 2); p += 6 + len; } }
  const members = new Set();
  const fc = buf.readUInt16BE(p); p += 2; for (let i = 0; i < fc; i++) { members.add('F:' + u(buf.readUInt16BE(p + 2)) + ':' + u(buf.readUInt16BE(p + 4))); p += 6; skipAttrs(); }
  const mc = buf.readUInt16BE(p); p += 2; for (let i = 0; i < mc; i++) { members.add('M:' + u(buf.readUInt16BE(p + 2)) + ':' + u(buf.readUInt16BE(p + 4))); p += 6; skipAttrs(); }
  const refs = [];
  for (let i = 1; i < n; i++) { const e = cp[i]; if (e && (e.t === 9 || e.t === 10 || e.t === 11)) { const nt = cp[e.b]; refs.push({ owner: u(cp[e.a].a), kind: e.t === 9 ? 'F' : 'M', name: u(nt.a), desc: u(nt.b) }); } }
  return { self, sup, ifs, members, refs };
}
const [cj, prefix, ...tjs] = process.argv.slice(2);
const target = new Map();
for (const t of tjs) for (const e of readZip(fs.readFileSync(t))) if (e.name.endsWith('.class')) { try { const c = parse(e.data()); target.set(c.self, c); } catch {} }
function has(owner, key, seen = new Set()) { if (seen.has(owner)) return null; seen.add(owner); const c = target.get(owner); if (!c) return null; if (c.members.has(key)) return true; for (const s of [c.sup, ...c.ifs]) { if (!s) continue; if (target.has(s)) { const r = has(s, key, seen); if (r) return true; } } return false; }
const seenRef = new Set(); let total = 0, ok = 0; const miss = [];
for (const e of readZip(fs.readFileSync(cj))) {
  if (!e.name.endsWith('.class')) continue; let c; try { c = parse(e.data()); } catch { continue; }
  for (const r of c.refs) { if (!r.owner.replace(/^\[+L?/, '').startsWith(prefix)) continue; const k = r.owner + '|' + r.kind + r.name + r.desc; if (seenRef.has(k)) continue; seenRef.add(k); total++;
    if (r.name === '<init>' || true) { const res = has(r.owner, r.kind + ':' + r.name + ':' + r.desc); if (res === true) ok++; else miss.push((res === null ? 'NOCLASS ' : 'NOMEMBER ') + r.owner + '.' + r.name + r.desc); } }
}
console.log(path.basename(cj), 'prefix', prefix, 'distinct refs', total, 'resolved', ok, 'missing', miss.length);
miss.slice(0, 25).forEach(m => console.log('  ' + m));
