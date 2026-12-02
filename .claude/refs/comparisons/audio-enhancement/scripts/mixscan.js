const fs = require('fs'), zlib = require('zlib'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, 'keyscan.js'), 'utf8').split('const KEYMAP_OWNERS')[0].replace(/const fs[^\n]*\n|const path[^\n]*\n|const zlib[^\n]*\n/g, '');
eval(src);

function parseClass(buf) {
  let p = 8;
  const n = buf.readUInt16BE(p); p += 2;
  const cp = new Array(n);
  for (let i = 1; i < n; i++) {
    const t = buf[p++];
    switch (t) {
      case 1: { const l = buf.readUInt16BE(p); cp[i] = { t, s: buf.toString('utf8', p + 2, p + 2 + l) }; p += 2 + l; break; }
      case 3: case 4: p += 4; break;
      case 5: case 6: p += 8; i++; break;
      case 7: case 8: case 16: case 19: case 20: cp[i] = { t, a: buf.readUInt16BE(p) }; p += 2; break;
      case 9: case 10: case 11: case 12: case 17: case 18: cp[i] = { t, a: buf.readUInt16BE(p), b: buf.readUInt16BE(p + 2) }; p += 4; break;
      case 15: p += 3; break;
      default: throw new Error('tag ' + t);
    }
  }
  const u = i => cp[i].s;
  p += 2;
  p += 2; p += 2;
  const ni = buf.readUInt16BE(p); p += 2 + 2 * ni;
  function elem() {
    const tag = String.fromCharCode(buf[p++]);
    if ('BCDFIJSZs'.includes(tag)) { const v = tag === 's' ? u(buf.readUInt16BE(p)) : buf.readUInt16BE(p); p += 2; return v; }
    if (tag === 'e') { const v = u(buf.readUInt16BE(p + 2)); p += 4; return v; }
    if (tag === 'c') { const v = u(buf.readUInt16BE(p)); p += 2; return v; }
    if (tag === '@') return annot();
    if (tag === '[') { const c = buf.readUInt16BE(p); p += 2; const a = []; for (let i = 0; i < c; i++) a.push(elem()); return a; }
    throw new Error('elem ' + tag);
  }
  function annot() {
    const type = u(buf.readUInt16BE(p)); p += 2;
    const c = buf.readUInt16BE(p); p += 2;
    const pairs = {};
    for (let i = 0; i < c; i++) { const name = u(buf.readUInt16BE(p)); p += 2; pairs[name] = elem(); }
    return { type, pairs };
  }
  function attrs() {
    const c = buf.readUInt16BE(p); p += 2;
    const out = [];
    for (let i = 0; i < c; i++) {
      const name = u(buf.readUInt16BE(p)); const len = buf.readUInt32BE(p + 2); p += 6;
      const end = p + len;
      if (name === 'RuntimeInvisibleAnnotations' || name === 'RuntimeVisibleAnnotations') {
        const k = buf.readUInt16BE(p); p += 2;
        for (let j = 0; j < k; j++) out.push(annot());
      }
      p = end;
    }
    return out;
  }
  const fc = buf.readUInt16BE(p); p += 2;
  for (let i = 0; i < fc; i++) { p += 6; attrs(); }
  const mc = buf.readUInt16BE(p); p += 2;
  const methods = [];
  for (let i = 0; i < mc; i++) {
    const name = u(buf.readUInt16BE(p + 2)); p += 6;
    methods.push({ name, annots: attrs() });
  }
  const classAnnots = attrs();
  return { classAnnots, methods };
}

const norm = m => String(m).replace(/\(.*$/, '').replace(/^.*;/, '').trim();
const rows = [];
for (const jar of process.argv.slice(2)) {
  const mod = path.basename(jar, '.jar');
  const ents = readZip(fs.readFileSync(jar));
  for (const e of ents) {
    if (!e.name.endsWith('.class') || !/mixin/i.test(e.name)) continue;
    let c; try { c = parseClass(e.data()); } catch (x) { continue; }
    const mx = c.classAnnots.find(a => a.type === 'Lorg/spongepowered/asm/mixin/Mixin;');
    if (!mx) continue;
    const targets = [].concat(mx.pairs.value || [], mx.pairs.targets || []).map(t => t.replace(/^L/, '').replace(/;$/, ''));
    for (const t of targets) {
      for (const m of c.methods) {
        for (const a of m.annots) {
          const kind = a.type.replace(/^.*\//, '').replace(/;$/, '');
          if (!/^(Inject|Redirect|ModifyConstant|ModifyArg|ModifyArgs|ModifyVariable|Overwrite|ModifyExpressionValue|ModifyReturnValue|ModifyReceiver|WrapOperation|WrapWithCondition|WrapMethod)$/.test(kind)) continue;
          let meths = a.pairs.method ? [].concat(a.pairs.method) : (kind === 'Overwrite' ? [m.name] : ['']);
          const at = [].concat(a.pairs.at || [])[0];
          rows.push([mod, e.name, t, kind, meths.map(norm).join(','), at && at.pairs ? (at.pairs.value || '') : '', at && at.pairs ? (at.pairs.target || '') : '']);
        }
      }
    }
  }
}
console.log('mod,class,target,kind,method,at_value,at_target');
for (const r of rows) console.log(r.map(x => /[",\n]/.test(String(x)) ? '"' + String(x).replace(/"/g, '""') + '"' : x).join(','));
