const fs=require("fs"), path=require("path");
const sp=process.argv[2];
const slugs=process.argv.slice(3);
const jarns=fs.readFileSync(sp+"/scan/jar_ns.tsv","utf8").split(/\r?\n/).filter(Boolean).map(l=>l.split("\t"));
const nsJars=new Map();
for(const [j,ns] of jarns){ if(!nsJars.has(ns)) nsJars.set(ns,new Set()); nsJars.get(ns).add(j.replace(/[-_+0-9.].*$/,"")); }
function walk(d,acc=[]){ for(const e of fs.readdirSync(d,{withFileTypes:true})){ const p=path.join(d,e.name); if(e.isDirectory()) walk(p,acc); else acc.push(p);} return acc; }
const out=[];
for(const s of slugs){
  const root=sp+"/x/"+s;
  if(!fs.existsSync(root)) { console.log(s,"MISSING"); continue; }
  const files=walk(root).map(f=>path.relative(root,f).split(path.sep).join("/"));
  const mc=files.filter(f=>/(^|\/)pack\.mcmeta$/.test(f));
  let pf="?",sf="",desc="";
  if(mc.length){ const t=fs.readFileSync(root+"/"+mc[0],"utf8"); const m=t.match(/"pack_format"\s*:\s*(\d+)/); pf=m?m[1]:"?"; const m2=t.match(/"supported_formats"\s*:\s*(\{[^}]*\}|\[[^\]]*\]|\d+)/); sf=m2?m2[1].replace(/\s+/g,""):""; const hasOv=/"overlays"/.test(t); if(hasOv) sf+=" +overlays"; }
  const base=mc.length? path.posix.dirname(mc[0]) : ".";
  const rel=f=>base==="."?f:f.startsWith(base+"/")?f.slice(base.length+1):f;
  const rf=files.map(rel);
  const nsCount=new Map();
  for(const f of rf){ const m=f.match(/^assets\/([^/]+)\//); if(m) nsCount.set(m[1],(nsCount.get(m[1])||0)+1); }
  const installed=[...nsCount.keys()].filter(n=>nsJars.has(n)&&n!=="minecraft").sort();
  const mcFiles=rf.filter(f=>f.startsWith("assets/minecraft/"));
  const flags=[];
  if(rf.some(f=>/^assets\/minecraft\/shaders\//.test(f))) flags.push("core-shaders:"+rf.filter(f=>/^assets\/minecraft\/shaders\//.test(f)).length);
  if(rf.some(f=>/^assets\/minecraft\/textures\/gui\/sprites\//.test(f))) flags.push("sprites:"+rf.filter(f=>/^assets\/minecraft\/textures\/gui\/sprites\//.test(f)).length);
  if(rf.some(f=>f==="assets/minecraft/textures/gui/widgets.png")) flags.push("widgets.png");
  if(rf.some(f=>f==="assets/minecraft/textures/gui/container/inventory.png")) flags.push("inventory.png");
  if(rf.some(f=>/^assets\/minecraft\/font\//.test(f))) flags.push("font");
  if(rf.some(f=>/^assets\/minecraft\/sounds/.test(f))) flags.push("sounds");
  if(rf.some(f=>/^assets\/minecraft\/lang\//.test(f))) flags.push("lang:"+rf.filter(f=>/^assets\/minecraft\/lang\//.test(f)).length);
  if(rf.some(f=>/^assets\/minecraft\/textures\/(block|item|entity)\//.test(f))) flags.push("world-textures:"+rf.filter(f=>/^assets\/minecraft\/textures\/(block|item|entity|environment)\//.test(f)).length);
  if(rf.some(f=>/optigui|\.properties$/.test(f)&&/optifine|cit|optigui/.test(f))) flags.push("optifine/optigui-files");
  console.log("=== "+s);
  console.log("  pack_format="+pf+(sf?" supported_formats="+sf:"")+" files="+files.length+" mcfiles="+mcFiles.length+" ns="+nsCount.size+" base="+base);
  console.log("  flags: "+flags.join(", "));
  console.log("  installed-mod namespaces covered: "+installed.map(n=>n+"("+nsCount.get(n)+")").join(", "));
  out.push({slug:s,pf,sf,files:files.length,installed});
}
fs.writeFileSync(sp+"/scan/analysis.json",JSON.stringify(out,null,1));
