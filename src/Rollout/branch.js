 if(spec){
 let idx=Math.floor(step/60);
 spec.a.forEach((a,j)=>{let e=els.get('cue'+j);e.g.dataset.on=j===idx?'yes':'no';e.desc=()=>a[3]+(j===idx?' '+spec.v[mode]:'')});
 if(n===26){
 let visible=step>=60&&step<120&&!mode;
 if(visible&&!els.has('R-CR')){ship(['R-CR',500,196,'Confirmed at the observation stop.']);refresh()}
 if(!visible&&els.has('R-CR')){els.get('R-CR').g.remove();els.delete('R-CR');if(pin==='R-CR')select('');refresh()}
 }
 if(n===62)move('R-CR',mode?397+Math.min(1,step/120)*153:397,200);
 if(n===17)move('CR',mode?280:562,mode?273:185);
 if(n===8)els.get('line0').g.style.opacity=mode?.15:1;
 if(n===19)for(let k=0;k<2;k++)els.get('line'+k).g.style.opacity=(mode===k||mode===3&&k===Number(step>=120))?1:.16;
 if(n===60||n===5)spec.lines.forEach((l,j)=>{if(l[5]==='route')els.get('line'+j).g.style.opacity=(n===5?Math.floor((j-1)/2):j)===mode?1:.15});
 }
