const fs=require("fs"), path=require("path");
const sp=process.argv[2];
const slugs=process.argv.slice(3);
const SEP=path.sep;
const rows=fs.readFileSync(sp+"/scan/jar_gui_png.tsv","utf8").split(/\r?\n/).filter(Boolean).map(l=>l.split("\t"));
const jarSets=new Map(); // ns -> Set(rel)
for(const [j,ns,rel] of rows){ if(!jarSets.has(ns)) jarSets.set(ns,new Set()); jarSets.get(ns).add(rel); }
const van=new Set(fs.readFileSync(sp+"/scan/vanilla_gui_png.txt","utf8").split(/\r?\n/).filter(Boolean));
jarSets.set("minecraft",van);
function walk(d,acc=[]){ for(const e of fs.readdirSync(d,{withFileTypes:true})){ const p=path.join(d,e.name); if(e.isDirectory()) walk(p,acc); else acc.push(p);} return acc; }
const EXCL=new Set(["apotheosis","fabric","quark"]);
const result={};
for(const s of slugs){
  const root=sp+"/x/"+s;
  if(!fs.existsSync(root)){ continue; }
  const files=walk(root).map(f=>path.relative(root,f).split(SEP).join("/"));
  const mc=files.filter(f=>/(^|\/)pack\.mcmeta$/.test(f));
  const base=mc.length? path.posix.dirname(mc[0]) : ".";
  const rf=files.map(f=>base==="."?f:(f.startsWith(base+"/")?f.slice(base.length+1):f));
  const pk=new Map();
  for(const f of rf){ const m=f.match(/^assets\/([^/]+)\/(.*)$/); if(!m) continue; if(!pk.has(m[1])) pk.set(m[1],new Set()); pk.get(m[1]).add(m[2]); }
  const parts=[];
  for(const [ns,jset] of jarSets){
    if(EXCL.has(ns)) continue;
    const pset=pk.get(ns); if(!pset) continue;
    let c=0; for(const p of jset) if(pset.has(p)) c++;
    if(c>0 || ns==="minecraft") parts.push({ns,c,t:jset.size,p:pset.size});
  }
  result[s]=parts;
}
fs.writeFileSync(sp+"/scan/coverage.json",JSON.stringify(result,null,1));
for(const [s,parts] of Object.entries(result)){
  console.log(s+": "+parts.sort((a,b)=>a.ns==="minecraft"?-1:b.ns==="minecraft"?1:b.c-a.c).map(x=>x.ns+" "+x.c+"/"+x.t).join(", "));
}
