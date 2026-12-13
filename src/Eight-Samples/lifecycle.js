let life=0,active=true;
window.suspendTrial=()=>{
 active=false;life++;stop();cache.clear();scratch.width=0;background=null;ctx.clearRect(0,0,2304,1504);current=-1;
 map.classList.remove('ready');pin='';held=false;selection=-1;revealed=false;
 $('#speed').value='1';rate=1;$('#route').value='A';first=0;last=129;branch='A';ms=0;
 range.max=last;range.value=0;pointer.style.display='none';dd.removeAttribute('transform');dd.querySelector('text').setAttribute('y',181);
 $('#question').hidden=false;$('.choices').hidden=false;$('#confirm').hidden=false;$('#confirm').disabled=true;$('#reveal').hidden=true;
 $('#controls').hidden=true;$('#why').hidden=true;$('#unpin').hidden=true;$('#focusmark').style.display='none';note.textContent='';$('details').open=false;
 choices.forEach(el=>{el.disabled=false;el.setAttribute('aria-pressed','false')});syncPins();show('home')
};
window.wakeTrial=()=>{active=true;if(clean.complete&&clean.naturalWidth)clean.onload()};
