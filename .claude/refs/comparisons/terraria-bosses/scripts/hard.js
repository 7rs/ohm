const fs=require("fs");
function csv(t){const rows=[];let r=[],f="",q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}else if(c=='"')q=true;else if(c==","){r.push(f);f=""}else if(c=="\n"||c=="\r"){if(c=="\r"&&t[i+1]=="\n")i++;r.push(f);rows.push(r);r=[];f=""}else f+=c}if(f||r.length){r.push(f);rows.push(r)}return rows.slice(1).filter(x=>x.length>=5)}
const cand=csv(fs.readFileSync(process.argv[2],"utf8"));
const inst=csv(fs.readFileSync(process.argv[3],"utf8"));
const norm=m=>String(m).split(",").map(x=>x.replace(/\(.*$/,"").replace(/^.*;/,"").trim()).filter(Boolean);
const EX=["Redirect","ModifyConstant"];
let shared=0,hard=0,ow=0;
for(const c of cand){const cm=norm(c[4]);
 for(const i of inst){ if(i[2]!==c[2])continue; const im=norm(i[4]); if(!cm.some(m=>im.includes(m)))continue;
  if(c[3]==="Overwrite"||i[3]==="Overwrite"){ow++;console.log("OVERWRITE "+c[0].slice(0,30)+" "+c[3]+" "+c[2].split("/").pop()+"."+cm.join("|")+" <-> "+i[0].slice(0,36)+" "+i[3]+" "+im.join("|"));continue}
  if(EX.includes(c[3])&&EX.includes(i[3])&&c[5]===i[5]&&c[6]===i[6]&&c[6]!==""){hard++;console.log("HARD "+c[0].slice(0,30)+" "+c[3]+" "+c[2].split("/").pop()+"."+cm.join("|")+" <-> "+i[0].slice(0,36)+" "+i[3]+" ["+c[6]+"]");continue}
  shared++;
 }}
console.log("rows",cand.length,"same-method shared",shared,"same-call exclusive",hard,"overwrite pairs",ow);
