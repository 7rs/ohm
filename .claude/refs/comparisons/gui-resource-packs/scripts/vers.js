const fs=require("fs");
const v=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));
for(const x of v){
  console.log([x.version_number,x.name,x.version_type,x.date_published.slice(0,10),x.game_versions.join(","),x.loaders.join(","),x.downloads,x.files.map(f=>f.filename+" "+f.size+" "+f.hashes.sha1+" "+f.url).join(";")].join(" | "));
}
