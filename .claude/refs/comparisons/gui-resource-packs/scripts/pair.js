const fs=require("fs"), path=require("path");
const sp=process.argv[2], a=process.argv[3], bs=process.argv.slice(4);
function walk(d,acc=[]){ for(const e of fs.readdirSync(d,{withFileTypes:true})){ const p=path.join(d,e.name); if(e.isDirectory()) walk(p,acc); else acc.push(p);} return acc; }
const set=n=>{const r=sp+"/x/"+n; return new Set(walk(r).map(f=>path.relative(r,f).split(path.sep).join("/")).filter(f=>f.startsWith("assets/")));};
const A=set(a);
for(const b of bs){ const B=set(b); const both=[...B].filter(f=>A.has(f)); console.log(a+" x "+b+": "+both.length+" shared of "+B.size+" ("+both.filter(f=>/widgets|slider|checkbox|button|inventory|generic_54/.test(f)).slice(0,6).map(f=>f.replace("assets/minecraft/textures/gui/","")).join(", ")+")"); }
