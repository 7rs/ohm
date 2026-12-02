const fs=require("fs");
const sp=process.argv[2];
const own=fs.readFileSync(sp+"/scan/ownassets.tsv","utf8").split(/\r?\n/).filter(Boolean).map(l=>l.split("\t"));
const by=new Map();
for(const [j,p] of own){ (by.get(j)||by.set(j,[]).get(j)).push(p.replace(/^assets\//,"").replace("/textures/gui/","::")); }
const rows=[...by.entries()].sort((a,b)=>b[1].length-a[1].length);
for(const [j,ps] of rows){ console.log(String(ps.length).padStart(4)+"  "+j+"   e.g. "+ps.slice(0,4).join(", ")); }
