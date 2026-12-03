const fs=require("fs"), path=require("path");
const sp=process.argv[2]; const packs=process.argv.slice(3);
function walk(d,acc=[]){ for(const e of fs.readdirSync(d,{withFileTypes:true})){ const p=path.join(d,e.name); if(e.isDirectory()) walk(p,acc); else acc.push(p);} return acc; }
const rpdir=sp+"/scan/rp";
const existing=fs.readdirSync(rpdir).map(f=>({name:f.replace(/\.txt$/,""),files:new Set(fs.readFileSync(rpdir+"/"+f,"utf8").split(/\r?\n/).filter(x=>x&&x.startsWith("assets/")))}));
console.log("existing packs (asset file counts): "+existing.map(e=>e.name+"="+e.files.size).join("; "));
for(const p of packs){
  const root=sp+"/x/"+p;
  const files=walk(root).map(f=>path.relative(root,f).split(path.sep).join("/")).filter(f=>f.startsWith("assets/"));
  const set=new Set(files);
  const parts=[];
  for(const e of existing){ const both=[...e.files].filter(f=>set.has(f)); if(both.length) parts.push(e.name+": "+both.length+" ("+both.slice(0,4).join(", ")+")"); }
  console.log("## "+p+" ("+files.length+" assets): "+(parts.length?parts.join(" | "):"no shared path with any installed resource pack"));
}
