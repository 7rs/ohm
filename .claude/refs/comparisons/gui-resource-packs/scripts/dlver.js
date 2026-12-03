// usage: bun dlver.js <sp> <slug> <version_number> <outdirname> [filenameIncludes]
const fs=require("fs"); const {spawnSync}=require("child_process");
const [sp,slug,vn,outn,inc]=process.argv.slice(2);
(async()=>{
 const H={headers:{"User-Agent":"mod-research-client/1.0"}};
 const v=await (await fetch("https://api.modrinth.com/v2/project/"+slug+"/version",H)).json();
 const m=v.filter(x=>x.version_number===vn && x.game_versions.includes("1.20.1") && (!inc||x.files[0].filename.includes(inc)));
 if(!m.length){ console.log("no match",slug,vn); return; }
 const x=m[0], f=x.files[0];
 const d=sp+"/dl/"+outn, xd=sp+"/x/"+outn; fs.mkdirSync(d,{recursive:true}); fs.mkdirSync(xd,{recursive:true});
 const buf=Buffer.from(await (await fetch(f.url,H)).arrayBuffer()); fs.writeFileSync(d+"/pack.zip",buf);
 const h=require("crypto").createHash("sha1").update(buf).digest("hex");
 const e=spawnSync("7z",["x","-y","-bso0","-bsp0","-o"+xd,d+"/pack.zip"],{encoding:"utf8"});
 console.log(outn,x.version_number,x.date_published.slice(0,10),f.filename,f.size,"sha1ok="+(h===f.hashes.sha1),"7z="+e.status,"dl="+x.downloads);
})();
