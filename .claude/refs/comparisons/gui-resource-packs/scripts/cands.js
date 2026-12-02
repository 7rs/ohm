const fs=require("fs");
const UA={headers:{"User-Agent":"mod-research-client/1.0"}};
const slugs=process.argv.slice(3);
const sp=process.argv[2];
(async()=>{
  const rows=[];
  for(const s of slugs){
    try{
      const p=await (await fetch("https://api.modrinth.com/v2/project/"+s,UA)).json();
      if(p.error){ rows.push({slug:s,error:p.error}); continue; }
      const vurl="https://api.modrinth.com/v2/project/"+s+"/version?game_versions="+encodeURIComponent('["1.20.1"]');
      const v=await (await fetch(vurl,UA)).json();
      v.sort((a,b)=>b.date_published.localeCompare(a.date_published));
      const lat=v[0];
      const tot=v.reduce((a,x)=>a+x.downloads,0);
      rows.push({slug:s,title:p.title,id:p.id,downloads:p.downloads,followers:p.followers,published:p.published.slice(0,10),updated:p.updated.slice(0,10),
        n120:v.length,tot120:tot,latest:lat?lat.version_number:"-",latestDate:lat?lat.date_published.slice(0,10):"-",latestType:lat?lat.version_type:"-",
        file:lat?lat.files[0].filename:"-",size:lat?lat.files[0].size:0,url:lat?lat.files[0].url:"-",sha1:lat?lat.files[0].hashes.sha1:"-",
        deps:lat?lat.dependencies.map(d=>d.dependency_type+":"+(d.project_id||d.file_name)).join(","):"",
        cats:(p.categories||[]).concat(p.additional_categories||[]).join("/"),issues:p.issues_url,source:p.source_url,
        loaders:lat?lat.loaders.join(","):""});
    }catch(e){ rows.push({slug:s,error:String(e)}); }
  }
  fs.writeFileSync(sp+"/cands.json",JSON.stringify(rows,null,1));
  for(const r of rows){ console.log(r.error? r.slug+" ERROR "+r.error : [r.slug,r.title,"dl="+r.downloads,"fol="+r.followers,"upd="+r.updated,"n1.20.1="+r.n120,"dl1.20.1="+r.tot120,"latest="+r.latest,r.latestDate,r.latestType,r.file,r.size].join(" | ")); }
})();
