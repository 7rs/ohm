// Builds data/pack_matrix.csv: for each extracted pack, pack.mcmeta values, file counts, layout flags and
// the share of the installed mods' GUI PNGs (and of the vanilla 1.20.1 GUI PNGs) that the pack replaces.
// usage: bun ledger.js <scratch-dir> <out.csv> <label=dir> ...
// <scratch-dir> holds x/<dir>/ (each pack extracted into its own folder) and scan/jar_gui_png.tsv, scan/vanilla_gui_png.txt
const fs=require("fs"), path=require("path");
const [sp,out,...pairs]=process.argv.slice(2);
const rows=fs.readFileSync(sp+"/scan/jar_gui_png.tsv","utf8").split(/\r?\n/).filter(Boolean).map(l=>l.split("\t"));
const jarSets=new Map();
for(const [j,ns,rel] of rows){ if(!jarSets.has(ns)) jarSets.set(ns,new Set()); jarSets.get(ns).add(rel); }
jarSets.set("minecraft",new Set(fs.readFileSync(sp+"/scan/vanilla_gui_png.txt","utf8").split(/\r?\n/).filter(Boolean)));
const KEY=["minecraft","jei","emi","ae2","create","sophisticatedcore","curios","mekanism","botania","irons_spellbooks","tacz","touhou_little_maid","waystones","betteradvancements","twilightforest","aether","iceandfire","immersive_aircraft","cloth-config2","yet_another_config_lib_v3"];
function walk(d,acc=[]){ for(const e of fs.readdirSync(d,{withFileTypes:true})){ const p=path.join(d,e.name); if(e.isDirectory()) walk(p,acc); else acc.push(p);} return acc; }
const header=["label","pack_format","supported_formats","files","assets_files","has_widgets_png","gui_sprites_files","core_shader_files","lang_files",...KEY.map(k=>"cov_"+k)];
const lines=[header.join(",")];
for(const pr of pairs){
  const [label,dir]=pr.split("=");
  const root=sp+"/x/"+dir;
  const all=walk(root).map(f=>path.relative(root,f).split(path.sep).join("/"));
  const mc=all.find(f=>/(^|\/)pack\.mcmeta$/.test(f)); const base=mc?path.posix.dirname(mc):".";
  const rf=all.map(f=>base==="."?f:(f.startsWith(base+"/")?f.slice(base.length+1):f));
  let pf="",sf="";
  if(mc){ const t=fs.readFileSync(root+"/"+mc,"utf8"); const m=t.match(/"pack_format"\s*:\s*(\d+)/); pf=m?m[1]:""; const m2=t.match(/"supported_formats"\s*:\s*(\{[^}]*\}|\[[^\]]*\]|\d+)/); sf=m2?m2[1].replace(/\s+/g,"").replace(/,/g,";"):""; }
  const files=new Set(rf);
  const cov=KEY.map(ns=>{ const j=jarSets.get(ns); if(!j) return "-"; let c=0; const pre=ns==="minecraft"?"assets/minecraft/":"assets/"+ns+"/"; for(const p of j) if(files.has(pre+p)) c++; return c+"/"+j.size; });
  lines.push([label,pf,'"'+sf+'"',rf.length,rf.filter(f=>f.startsWith("assets/")).length,files.has("assets/minecraft/textures/gui/widgets.png"),rf.filter(f=>f.startsWith("assets/minecraft/textures/gui/sprites/")).length,rf.filter(f=>f.startsWith("assets/minecraft/shaders/")).length,rf.filter(f=>/^assets\/minecraft\/lang\//.test(f)).length,...cov].join(","));
}
fs.writeFileSync(out,lines.join("\n")+"\n");
console.log(lines.length-1+" packs written to "+out);
