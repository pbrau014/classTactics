global.window=global;global.ImageData=class{constructor(a){this.data=a}};
require('./decoder.js');const fs=require('fs'),hash=require('crypto').createHash,results={};
for(let n of Object.keys(require("./extra.json"))){
 let b=fs.readFileSync(n===6?'../Slide-06/routes.gif':n+'.gif'),p=781,arr=[];resetPool();
 while(b[p]===33){let start=p,x=b.readUInt16LE(p+9),y=b.readUInt16LE(p+11),w=b.readUInt16LE(p+13),h=b.readUInt16LE(p+15);
 arr.push([x,y,x+w,y+h,hash('sha256').update(readPatch(b,{start,w,h}).data).digest('hex')]);p+=19;while(b[p])p+=1+b[p];p++}
 results[n]=arr
}
fs.writeFileSync('patches.json',JSON.stringify(results))
