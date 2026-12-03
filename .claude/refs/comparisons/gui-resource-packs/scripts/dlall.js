const fs=require("fs");
const {spawnSync}=require("child_process");
const sp=process.argv[2];
const rows=JSON.parse(fs.readFileSync(sp+"/api/cands.json","utf8"));
const skip=new Set(["javabed-ui"]); // handled below if needed
(async()=>{
  for(const r of rows){
    if(r.error||!r.url||r.url==="-") continue;
    const d=sp+"/dl/"+r.slug, x=sp+"/x/"+r.slug;
    if(fs.existsSync(x)) { console.log("skip existing",r.slug); continue; }
    fs.mkdirSync(d,{recursive:true}); fs.mkdirSync(x,{recursive:true});
    const res=await fetch(r.url,{headers:{"User-Agent":"mod-research-client/1.0"}});
    const buf=Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(d+"/pack.zip",buf);
    const h=require("crypto").createHash("sha1").update(buf).digest("hex");
    const ok=h===r.sha1;
    const e=spawnSync("7z",["x","-y","-bso0","-bsp0","-o"+x,d+"/pack.zip"],{encoding:"utf8"});
    console.log(r.slug,"bytes="+buf.length,"sha1ok="+ok,"7z="+e.status);
  }
})();
