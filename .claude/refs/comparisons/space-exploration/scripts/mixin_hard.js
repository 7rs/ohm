const fs=require("fs");
function csv(t){const rows=[];let r=[],f="",q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}else if(c=='"')q=true;else if(c==","){r.push(f);f=""}else if(c=="\n"||c=="\r"){if(c=="\r"&&t[i+1]=="\n")i++;r.push(f);rows.push(r);r=[];f=""}else f+=c}if(f||r.length){r.push(f);rows.push(r)}return rows.slice(1).filter(x=>x.length>=5)}
const cand=csv(fs.readFileSync(process.argv[2],"utf8")), inst=csv(fs.readFileSync(process.argv[3],"utf8"));
const skip=k=>["Shadow","Accessor","Invoker"].includes(k);
const norm=m=>String(m).split(",").map(x=>x.replace(/\(.*$/,"").replace(/^.*;/,"").trim()).filter(Boolean);
const R=["Redirect","ModifyConstant"];
let hard=[],ow=[];
for(const c of cand){ if(skip(c[3]))continue; const cm=norm(c[4]);
 for(const i of inst){ if(i[2]!==c[2]||skip(i[3]))continue; const im=norm(i[4]); if(!cm.some(m=>im.includes(m)))continue;
  if(c[3]=="Overwrite"||i[3]=="Overwrite") ow.push([c[0],c[3],c[2],cm.join("|"),i[0],i[3]].join(" "));
  else if(R.includes(c[3])&&R.includes(i[3])) hard.push([c[0],c[3],c[2],cm.join("|"),c[6],"<->",i[0],i[3],i[6]].join(" "));
 }}
console.log("both-redirect-type same method:",hard.length);hard.forEach(x=>console.log(x));
console.log("overwrite on hooked method:",ow.length);ow.forEach(x=>console.log(x));
// also candidate Redirect vs installed any on same method
for(const c of cand){ if(!R.includes(c[3]))continue; const cm=norm(c[4]); for(const i of inst){ if(i[2]===c[2]&&!skip(i[3])&&norm(i[4]).some(m=>cm.includes(m))) console.log("candRedirect vs",i[0],i[3],i[4],i[6]);}}
