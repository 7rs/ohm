// Builds products.csv from the Modrinth API dump (api/cands.json), the cfwidget dumps (api/cf_*.json) and a notes table.
// usage: bun products.js <scratch-dir> <out.csv>
const fs=require("fs");
const [sp,out]=process.argv.slice(2);
const c=JSON.parse(fs.readFileSync(sp+"/api/cands.json","utf8"));
const by=new Map(c.filter(x=>!x.error).map(x=>[x.slug,x]));
const N={
 "unique-dark-refined":["researched","ASKED. 1.20.1 build 1.9 (2025-11-04) not rebuilt since; vanilla GUI + Create + ETF config only"],
 "javaui":["researched","ASKED. All 33 asset files are under textures/gui/sprites (1.20.2+ layout); 1.20.1 reads widgets.png: no effect; pack_format 9"],
 "unique-dark":["researched","Same author as UDR; 1.20.1 build 2.10 (2026-11-13); adds AE2, JEI, Sophisticated Core, Curios, EMI (3/8), Waystones, Twilight Forest"],
 "plain-dark":["researched","Same author tracker as Unique Dark; same coverage; 266 downloads on 1.20.1"],
 "unique-dark-vanilla":["researched","Free vanilla-only sibling; 2025-02"],
 "unique-dark-green":["excluded","6 KB, one widgets.png recolor; not a GUI pack"],
 "default-dark-mode":["researched","1.20 line frozen 2023-07-09; vanilla 46/86, AE2, Sophisticated Core, Better Advancements"],
 "default-dark-mode-expansion":["researched","Modded add-on for DDM; pack_format 18 (needs incompatibleResourcePacks); Mekanism, Botania, TACZ, Aether, JEI, Create, Sophisticated Core"],
 "mandalas-gui-dark-mode":["researched","Modrinth 'latest' tagged 1.20.1 is a 1.21.6 build (pack_format 64); real 1.20.1 builds are v5 (vanilla, 2024-01) and v4.5 modded (2023-09, pack_format 13)"],
 "unofficial-mandalas-gui-dark-mode-mod-compatibility":["researched","Add-on 0.3 (2024-11): EMI 7/8, Aether 10/71, Sophisticated Core 6/7, Curios; pack_format 34"],
 "mandalas-gui-dark-mode-curios-api-compat":["researched","Curios only"],
 "reimaginedguidark":["researched","1.20.1-specific build 1.9 (2025-07); vanilla 52/86, EMI 7/8"],
 "gui-revision-dark":["researched","6.3.0 for 1.20-1.20.1 (2025-10-24); vanilla 52/86, JEI 44/49, Sophisticated Core 7/7"],
 "more-modded-gui-revision-dark":["researched","Add-on: EMI 7/8, Cataclysm 6/37, Curios 2/2; requires two other projects"],
 "colourful-containers-dark-mode-gui":["researched","Newest file (26.2) lacks widgets.png; the 1.21.4 file (also tagged 1.20.1) has it; no core shader"],
 "colourful-containers-modded-dark-mode-gui-compat":["researched","5.6 (2025-06): JEI 42/49, Create 22/38, Sophisticated Core 7/7, Twilight Forest"],
 "dark-smooth-gui":["researched","0.14.1 colour variants (2026-08-09); vanilla 63/86, EMI 7/8, Sophisticated Core 7/7; overrides 4 core shaders incl. rendertype_gui"],
 "recolourful-containers-gui-hud-dark":["researched","3.1.4 for 1.19.4+ (2026-10-01); 1751 files; replaces text vsh/json (custom shader interface)"],
 "dark-coffe-gui":["researched","2.2.1 for 1.20.1 (2026-07-03); vanilla 57/86; add-on packs for JEI and Curios exist (not read)"],
 "dark-coffee-extras":["excluded","Hotbar only, sprites layout (pack_format 18)"],
 "night-ui":["researched","1.4.1 (2025-08); 11 MB; vanilla 53/86; pack_format 42"],
 "dark-gui-exp":["researched","1.19.4-1.20.1 build (2026-02); vanilla 43/86; pack_format 13"],
 "pretty-dark-ui":["excluded","Mostly sprites layout (265 of 294 files); vanilla 27/86"],
 "dark-sophisticated-backpack":["researched","Sophisticated Core 6/7; 2024-08; pack_format 4"],
 "true-dark-sophisticated-backpacks":["researched","Sophisticated Core 6/7; 2026-09-28; 8 files"],
 "oreui-recreation":["researched","OreUI style, widgets.png present (works on 1.20.1); 1.2 (2025-03-29); vanilla 38/86"],
 "javabed-ui":["researched","Ore UI, as Unintended 0.5 beta (2025-01-12); widgets.png present; Create 30/38"],
 "ore4j":["excluded","Sprites layout only (25 files); pack_format 69: no effect on 1.20.1"],
 "oreui":["excluded","Sprites layout (432 files), no widgets.png: buttons unchanged on 1.20.1"],
 "bedrock-ui-for-java":["excluded","Sprites layout only (71 files): no effect on 1.20.1"],
 "default-dark-mode-plus":["excluded","16.5 MB, 5769 files, 0 files under assets/minecraft; add-on bundle, not read further"],
};
const cf={};
for(const f of fs.readdirSync(sp+"/api").filter(x=>/^cf_.*\.json$/.test(x))){ try{ const d=JSON.parse(fs.readFileSync(sp+"/api/"+f,"utf8")); const s=f.replace(/^cf_/,"").replace(/\.json$/,""); const fl=(d.files||[]).filter(x=>(x.versions||[]).includes("1.20.1")).sort((a,b)=>b.uploaded_at.localeCompare(a.uploaded_at)); cf[s]={title:d.title,total:d.downloads&&d.downloads.total,newest:fl[0]?fl[0].name+" ("+fl[0].uploaded_at.slice(0,10)+")":""}; }catch(e){} }
const q=s=>'"'+String(s).replace(/"/g,'""')+'"';
const lines=["slug,modrinth_total_dl,modrinth_1.20.1_dl,modrinth_followers,modrinth_updated,newest_1.20.1_version,newest_1.20.1_date,newest_1.20.1_file,size_bytes,curseforge_total_dl,curseforge_newest_1.20.1_file,status,note"];
const order=Object.keys(N);
for(const s of order){
  const m=by.get(s)||{};
  const k=cf[s]||{};
  let tot="",d120="",fol="",upd="",ver="",dt="",file="",size="";
  if(s==="unique-dark-refined"){ tot=309274; d120=27538; fol=231; upd="2026-11-29"; ver="1.9"; dt="2025-11-04"; file="UD Refined - Lite - 1.20.1.zip"; size=5769714; }
  else if(s==="javaui"){ tot=26488; d120=26488; fol=52; upd="2025-01-16"; ver="1.0"; dt="2025-01-16"; file="JavaUI.zip"; size=38952; }
  else { tot=m.downloads||""; d120=m.tot120||""; fol=m.followers||""; upd=m.updated||""; ver=m.latest||""; dt=m.latestDate||""; file=m.file||""; size=m.size||""; }
  lines.push([s,tot,d120,fol,upd,ver,dt,q(file),size,k.total||"",q(k.newest||""),N[s][0],q(N[s][1])].join(","));
}
fs.writeFileSync(out,lines.join("\n")+"\n"); console.log(lines.length-1+" rows");
