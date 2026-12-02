const fs=require("fs"), path=require("path");
const [sp,pack,...nss]=process.argv.slice(2);
const rows=fs.readFileSync(sp+"/scan/jar_gui_png.tsv","utf8").split(/\r?\n/).filter(Boolean).map(l=>l.split("\t"));
function walk(d,acc=[]){ for(const e of fs.readdirSync(d,{withFileTypes:true})){ const p=path.join(d,e.name); if(e.isDirectory()) walk(p,acc); else acc.push(p);} return acc; }
const root=sp+"/x/"+pack;
const files=new Set(walk(root).map(f=>path.relative(root,f).split(path.sep).join("/")));
for(const ns of nss){
  const jar=[...new Set(rows.filter(r=>r[1]===ns).map(r=>r[2]))];
  const cov=jar.filter(p=>files.has("assets/"+ns+"/"+p)), miss=jar.filter(p=>!files.has("assets/"+ns+"/"+p));
  console.log("## "+ns+" covered "+cov.length+"/"+jar.length);
  console.log("   covered: "+cov.map(p=>p.replace(/^textures\//,"")).slice(0,12).join(", "));
  console.log("   missed: "+miss.map(p=>p.replace(/^textures\//,"")).slice(0,14).join(", "));
}
