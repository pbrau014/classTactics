// Decoder for this bundle's opaque, noninterlaced, global-palette GIF patch streams.
const pool=new ArrayBuffer(128*1048576),prefix=new Uint16Array(4096),suffix=new Uint8Array(4096),stack=new Uint8Array(4097);
let cursorPool=0;
window.resetPool=()=>{cursorPool=0};
window.readPatch=(bytes,{start,w,h})=>{
 const size=w*h*4,at=cursorPool;
 if(at+size>pool.byteLength||bytes[start+17]!==0||bytes[start+18]!==8)throw Error('Unexpected patch format');
 cursorPool+=size;
 const data=new Uint8ClampedArray(pool,at,size);
 let ptr=start+19,left=0,bits=0,word=0,width=9,next=258,old=-1,color=0,idx=0;
 while(true){
  while(bits<width){if(!left){left=bytes[ptr++];if(!left)throw Error('Missing GIF data')}word|=bytes[ptr++]<<bits;bits+=8;left--}
  let code=word&((1<<width)-1);word>>>=width;bits-=width;
  if(code===256){width=9;next=258;old=-1;continue}if(code===257)break;
  let c=code,top=0;if(c>next)throw Error('Bad symbol');
  if(c===next){stack[top++]=color;c=old}
  while(c>=258){if(top>=4096)throw Error('Bad prefix');stack[top++]=suffix[c];c=prefix[c]}
  color=c;stack[top++]=c;
  while(top){let j=13+3*stack[--top];data[idx++]=bytes[j];data[idx++]=bytes[j+1];data[idx++]=bytes[j+2];data[idx++]=255}
  if(old>=0&&next<4096){prefix[next]=old;suffix[next++]=color;if(next===1<<width&&width<12)width++}
  old=code;
 }
 if(idx!==size)throw Error('Bad frame length');
 return new ImageData(data,w,h)
};
