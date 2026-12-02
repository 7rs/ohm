const fs=require("fs");
function csv(t){const rows=[];let r=[],f="",q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}else if(c=='"')q=true;else if(c==","){r.push(f);f=""}else if(c=="\n"||c=="\r"){if(c=="\r"&&t[i+1]=="\n")i++;r.push(f);rows.push(r);r=[];f=""}else f+=c}if(f||r.length){r.push(f);rows.push(r)}return rows.slice(1).filter(x=>x.length>=5)}
const cand=csv(fs.readFileSync(process.argv[2],"utf8"));
const inst=csv(fs.readFileSync(process.argv[3],"utf8"));
const skip=k=>["Shadow","Accessor","Invoker"].includes(k);
const norm=m=>String(m).split(",").map(x=>x.replace(/\(.*$/,"").replace(/^.*;/,"").trim()).join(",");
let pairs=0,hard=0;
for(const c of cand){ if(skip(c[3])) continue; const cm=norm(c[4]).split(",").filter(Boolean);
  for(const i of inst){ if(i[2]!==c[2]||skip(i[3])) continue; const im=norm(i[4]).split(",").filter(Boolean);
    const same=cm.some(m=>im.includes(m)); if(!same) continue; pairs++;
    const isHard=["Redirect","ModifyConstant","Overwrite"].includes(c[3])||["Redirect","ModifyConstant","Overwrite"].includes(i[3]);
    if(isHard) hard++;
    console.log((isHard?"HARD ":"shared ")+c[0].slice(0,26)+" "+c[3]+" "+c[2].split("/").pop()+"."+cm.join("|")+" <-> "+i[0].slice(0,34)+" "+i[3]+" "+norm(i[4])+" ["+i[5]+" "+(i[6]||"").slice(0,40)+"]");
  } }
console.log("candidate rows:",cand.length,"same-method pairs:",pairs,"hard:",hard);
