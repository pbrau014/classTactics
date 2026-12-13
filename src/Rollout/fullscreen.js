{
 const root=document.documentElement,nav=document.querySelector('nav'),main=document.querySelector('main');
 const button=document.createElement('button'),notice=document.createElement('span');
 button.id='fullscreen';button.type='button';button.textContent='Full screen';button.title='Enter full screen';
 notice.setAttribute('role','status');nav.append(button,notice);
 const active=()=>document.fullscreenElement===root;
 let frame=0;
 function fit(){
  frame=0;
  if(!active())return;
  const top=document.querySelector('header').offsetHeight+document.querySelector('progress').offsetHeight;
  root.style.setProperty('--header-space',top+'px');
  const layout=main.querySelector('.layout');
  if(!layout)return;
  if(innerWidth<950||innerWidth<innerHeight){main.style.removeProperty('zoom');return}
  const height=layout.offsetTop+layout.offsetHeight+12;
  const scale=Math.min(1,(innerHeight-top)/height);
  main.style.zoom=String(Math.max(.72,scale));
 }
 function schedule(){if(active()&&!frame)frame=requestAnimationFrame(fit)}
 function sync(){
  const on=active();
  button.textContent=on?'Exit full screen':'Full screen';
  button.title=on?'Exit full screen (Esc)':'Enter full screen';
  button.setAttribute('aria-pressed',String(on));notice.textContent='';
  if(on){scrollTo(0,0);schedule()}
  else{main.style.removeProperty('zoom');root.style.removeProperty('--header-space');button.focus({preventScroll:true})}
 }
 async function toggle(){
  try{if(active())await document.exitFullscreen();else await root.requestFullscreen()}
  catch{notice.textContent='Full screen unavailable. Open this file in a browser and try F11.'}
 }
 button.onclick=toggle;
 const escape=e=>{if(e.key==='Escape'&&active()){e.stopImmediatePropagation();document.exitFullscreen().catch(()=>{})}};
 document.addEventListener('keydown',escape,true);
 document.addEventListener('load',e=>{if(e.target.tagName==='IFRAME')e.target.contentDocument?.addEventListener('keydown',escape,true)},true);
 document.addEventListener('fullscreenchange',sync);
 addEventListener('resize',schedule);
 const observer=new ResizeObserver(schedule);
 observer.observe(document.querySelector('header'));observer.observe(main);
 new MutationObserver(()=>{const layout=main.querySelector('.layout');if(layout)observer.observe(layout);schedule()}).observe(main,{childList:true});
}
