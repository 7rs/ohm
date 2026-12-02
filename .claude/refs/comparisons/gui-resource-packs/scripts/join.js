const fs=require("fs");
const sp=process.argv[2];
const udr=new Set(fs.readFileSync(sp+"/scan/udr_gui_paths.txt","utf8").split(/\r?\n/).filter(Boolean));
const refs=fs.readFileSync(sp+"/scan/guirefs.tsv","utf8").split(/\r?\n/).filter(Boolean).map(l=>l.split("\t"));
const own=fs.readFileSync(sp+"/scan/ownassets.tsv","utf8").split(/\r?\n/).filter(Boolean).map(l=>l.split("\t"));
const ownMap=new Map();
for(const [j,p] of own){ const rel=p.replace(/^assets\/[^/]+\//,""); const k=j+"|"+rel; ownMap.set(k,true);}
const ids=new Map(fs.readFileSync(sp+"/scan/modids.tsv","utf8").split(/\r?\n/).filter(Boolean).map(l=>{const [j,i]=l.split("\t");return [j,i];}));
const out=new Map(), ownhits=new Map();
for(const [j,p] of refs){
  if(!udr.has(p)) continue;
  if(ownMap.has(j+"|"+p)){ (ownhits.get(j)||ownhits.set(j,[]).get(j)).push(p); continue; }
  (out.get(j)||out.set(j,[]).get(j)).push(p);
}
console.log("== jars that reference a path UDR retextures, and the jar has no own copy of that path");
for(const [j,ps] of [...out.entries()].sort()) console.log(j+" ["+(ids.get(j)||"")+"]\n   "+ps.join("\n   "));
console.log("\n== same path but the jar ships its own copy (not vanilla)");
for(const [j,ps] of [...ownhits.entries()].sort()) console.log(j+": "+ps.join(", "));
