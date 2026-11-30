const fs=require("fs");
for(const f of process.argv.slice(2)){
  const d=JSON.parse(fs.readFileSync(f,"utf8"));
  const files=(d.files||[]).filter(x=>(x.versions||[]).includes("1.20.1"));
  files.sort((a,b)=>b.uploaded_at.localeCompare(a.uploaded_at));
  const all=(d.files||[]).slice().sort((a,b)=>b.uploaded_at.localeCompare(a.uploaded_at));
  console.log(f+" | "+d.title+" | downloads="+JSON.stringify(d.downloads)+" | members="+(d.members||[]).map(m=>m.username).join(",")+" | updated?="+(d.last_fetch||"")+" | files="+(d.files||[]).length+" | 1.20.1 files="+files.length);
  console.log("   newest file overall: "+(all[0]&&(all[0].display+" "+all[0].uploaded_at.slice(0,10)+" "+all[0].versions.join(","))));
  console.log("   newest 1.20.1 file: "+(files[0]&&(files[0].display+" | "+files[0].name+" | "+files[0].uploaded_at.slice(0,10)+" | "+files[0].filesize+" | dl="+files[0].downloads)));
}
