const fs = require("fs");
function parse(f) {
  return fs.readFileSync(f, "utf8").split("\n").slice(1).filter(Boolean).map(l => {
    let f = "", q = false, r = [];
    for (let i = 0; i < l.length; i++) {
      const c = l[i];
      if (q) { if (c == '"') { if (l[i + 1] == '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c == '"') q = true;
      else if (c == ",") { r.push(f); f = ""; }
      else f += c;
    }
    r.push(f);
    return r;
  });
}
const cand = parse(process.argv[2]), inst = parse(process.argv[3]);
const HARD = new Set(["Redirect", "ModifyConstant", "Overwrite"]);
const meth = s => s.split(",").map(x => x.replace(/\(.*$/, ""));
let hard = 0, sameMethod = 0;
for (const a of cand) for (const b of inst) {
  if (a[2] !== b[2]) continue;
  if (!meth(a[4]).some(x => meth(b[4]).includes(x))) continue;
  sameMethod++;
  const ow = a[3] == "Overwrite" || b[3] == "Overwrite";
  const sameCall = a[5] == b[5] && a[6] == b[6] && a[6] != "";
  if (ow || ((HARD.has(a[3]) || HARD.has(b[3])) && sameCall)) {
    hard++;
    console.log("HARD", a[0], a[3], a[2], a[4], a[6], "<->", b[0], b[3], b[6]);
  }
}
console.log("same-method pairs:", sameMethod, "hard (same call with a Redirect or ModifyConstant on either side, or any Overwrite):", hard);
