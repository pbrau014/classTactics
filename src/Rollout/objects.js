 if(spec){
 spec.lines.forEach(([x,y,u,v,name,type],j)=>{
 let color=({red:'#992733',stop:'#985015',route:'#175c77',gray:'#59646b'})[type]||'#19669a';
 let path='<path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="'+color+'" stroke-width="3" '+(type?'stroke-dasharray="7 5"':'')+'/>';
 node('line'+j,name,name+' · '+(type==='stop'?'The line ends at the obstruction.':type==='red'?'The red indication is unconfirmed.':type==='route'?'Trace this possibility only.':type==='gray'?'No traveler is assigned.':'Check both ends of this relationship.'),path+(type&&type!=='stop'?arrow(u,v,Math.atan2(v-y,u-x)*180/Math.PI,color):''),0,0)
 });
 spec.a.forEach(([name,x,y,msg],j)=>node('cue'+j,name,()=>msg,'<rect width="'+(name.length*9+16)+'" height="24" x="'+(-name.length*4.5-8)+'" y="-12" rx="6" fill="#164960"/><text style="fill:white;stroke:none" font-size="15" y="5">'+name+'</text>',x,y,()=>seek(j*60)));
 if(n===1||n===2)node('B','B approach','Red DD may approach B. Its intent is unknown.',label(0,5,'B',19),500,80);
 if(n===36){ship(['CR',198,305,'This helper can report the lower approach only.']);node('north','Northern entrance','Check the northern side of this island.',label(0,0,'North'),376,32);node('south','Southern entrance','Check the opening below the island.',label(0,0,'South'),377,325)}
 if(n===62)node('areaA','A boundary','The CR starts inside the eastern rim.','<circle r="72" fill="none" stroke="#886422" stroke-width="3" stroke-dasharray="6 5"/>',378,200);
 }
