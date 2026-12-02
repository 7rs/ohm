const fs=require("fs");
const v=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));
v.sort((a,b)=>b.date_published.localeCompare(a.date_published));
const n=+process.argv[3]||8;
for(const x of v.slice(0,n)){ console.log("## "+x.version_number+" "+x.date_published.slice(0,10)+" "+x.files[0].filename+" gv="+x.game_versions.length); console.log((x.changelog||"").trim().slice(0,700)); console.log(); }
