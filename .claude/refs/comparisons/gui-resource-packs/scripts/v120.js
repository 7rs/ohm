const UA={headers:{"User-Agent":"mod-research-client/1.0"}};
(async()=>{
 for(const s of process.argv.slice(2)){
  const v=await (await fetch("https://api.modrinth.com/v2/project/"+s+"/version",UA)).json();
  v.sort((a,b)=>b.date_published.localeCompare(a.date_published));
  console.log("== "+s+" ("+v.length+" versions)");
  for(const x of v.slice(0,8)){
    const gv=x.game_versions; const has=gv.includes("1.20.1");
    console.log("  "+x.version_number+" | "+x.date_published.slice(0,10)+" | "+x.version_type+" | 1.20.1="+has+" | gv="+gv[0]+".."+gv[gv.length-1]+" ("+gv.length+") | "+x.files[0].filename.slice(0,60)+" | "+x.files[0].size+" | dl="+x.downloads);
  }
 }
})();
