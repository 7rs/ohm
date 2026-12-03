// reads a class file as data and prints the sequence of string/number constants pushed in <clinit> before each invoke
const fs=require('fs');
const buf=fs.readFileSync(process.argv[2]);
let p=8;const n=buf.readUInt16BE(p);p+=2;const cp=new Array(n);
for(let i=1;i<n;i++){const t=buf[p++];
 switch(t){case 1:{const l=buf.readUInt16BE(p);cp[i]={t,s:buf.toString('utf8',p+2,p+2+l)};p+=2+l;break}
 case 3:cp[i]={t,v:buf.readInt32BE(p)};p+=4;break;case 4:cp[i]={t,v:buf.readFloatBE(p)};p+=4;break;
 case 5:cp[i]={t,v:Number(buf.readBigInt64BE(p))};p+=8;i++;break;case 6:cp[i]={t,v:buf.readDoubleBE(p)};p+=8;i++;break;
 case 7:case 8:case 16:case 19:case 20:cp[i]={t,a:buf.readUInt16BE(p)};p+=2;break;
 case 9:case 10:case 11:case 12:case 17:case 18:cp[i]={t,a:buf.readUInt16BE(p),b:buf.readUInt16BE(p+2)};p+=4;break;
 case 15:p+=3;break;default:throw new Error('tag '+t)}}
const u=i=>cp[i].s;
p+=6;const ni=buf.readUInt16BE(p);p+=2+2*ni;
function skipAttrs(){const c=buf.readUInt16BE(p);p+=2;const out=[];for(let i=0;i<c;i++){const name=u(buf.readUInt16BE(p));const len=buf.readUInt32BE(p+2);out.push({name,start:p+6,len});p+=6+len}return out}
const fc=buf.readUInt16BE(p);p+=2;for(let i=0;i<fc;i++){p+=6;skipAttrs()}
const mc=buf.readUInt16BE(p);p+=2;let code=null;
for(let i=0;i<mc;i++){const name=u(buf.readUInt16BE(p+2));p+=6;const as=skipAttrs();if(name==='<clinit>'){const c=as.find(a=>a.name==='Code');code={s:c.start}}}
if(!code){console.log('no clinit');process.exit()}
const cl=buf.readUInt32BE(code.s+4);let pc=code.s+8;const end=pc+cl;
const LEN={0x10:2,0x11:3,0x12:2,0x13:3,0x14:3,0xb2:3,0xb3:3,0xb4:3,0xb5:3,0xb6:3,0xb7:3,0xb8:3,0xb9:5,0xba:5,0xbb:3,0xbd:3,0xc0:3,0xc1:3,0xa7:3,0xc6:3,0xc7:3,0x84:3,0x15:2,0x16:2,0x17:2,0x18:2,0x19:2,0x36:2,0x37:2,0x38:2,0x39:2,0x3a:2};
let pend=[];
while(pc<end){const op=buf[pc];let len=LEN[op]||1;if(op>=0x99&&op<=0xa6)len=3;
 if(op===0x12)pend.push(cp[buf[pc+1]].t===8?'"'+u(cp[buf[pc+1]].a)+'"':cp[buf[pc+1]].v);
 else if(op===0x13||op===0x14){const e=cp[buf.readUInt16BE(pc+1)];pend.push(e.t===8?'"'+u(e.a)+'"':e.v)}
 else if(op>=0x03&&op<=0x08)pend.push(op-3);else if(op===0x10)pend.push(buf.readInt8(pc+1));else if(op===0x11)pend.push(buf.readInt16BE(pc+1));
 else if(op===0x0e||op===0x0f)pend.push(op-0x0e);
 else if(op===0xb6||op===0xb7||op===0xb8||op===0xb9){const r=cp[buf.readUInt16BE(pc+1)];const nm=u(cp[r.b].a);if(/define|comment|push|pop|defineInRange/.test(nm)){console.log(nm,JSON.stringify(pend));pend=[]}}
 pc+=len}
