const fs=require("fs");
const seen=new Map();
for(const f of process.argv.slice(2)){
  const d=JSON.parse(fs.readFileSync(f,"utf8"));
  for(const h of d.hits||[]){ if(!seen.has(h.slug)) seen.set(h.slug,h); }
}
const rows=[...seen.values()].sort((a,b)=>b.downloads-a.downloads);
for(const h of rows) console.log([h.slug,h.title,h.downloads,h.follows,h.date_modified.slice(0,10),(h.categories||[]).join("/"),h.client_side].join(" | "));
console.log(rows.length+" unique");
