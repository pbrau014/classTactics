step=i;moving.forEach((s,j)=>{
 let [x,y]=pos(s,i);move(s[0],x,y);
 const a=els.get('arrow'+s[0]),t=tracks[j],b=t[Math.min(i+1,t.length-1)];let dx=b[0]-x,dy=b[1]-y;
 if(Math.hypot(dx,dy)<.001){let k=i;while(k>0&&Math.hypot(t[k][0]-x,t[k][1]-y)<.001)k--;dx=x-t[k][0];dy=y-t[k][1]}
 let mag=Math.hypot(dx,dy)||1;
 let gap=Math.hypot(t.at(-1)[0]-x,t.at(-1)[1]-y),offset=gap<46?-34:33;
 move(a.id,x+offset*dx/mag,y+offset*dy/mag);
 a.g.firstElementChild.setAttribute('transform','rotate('+Math.atan2(dy,dx)*180/Math.PI+')');
 a.desc=()=>s[0]+(gap<.01?' has reached the end of the illustrated route. The arrow marks its incoming direction.':' follows this direction on the marked route. The clock is illustrative.');
});
