function prepareLinks(n,requested){
 const f=$('footer'),note=data.jumps[n];$('progress').value=order.indexOf(n)+1;f.hidden=!note;f.replaceChildren();
 if(note){let a=document.createElement('a'),target=alias[note.target]||note.target;
 a.href='#slide-'+note.target;a.textContent='Open lesson '+num(order.indexOf(target)+1)+' · '+data.sources[target].title+' →';
 let title=document.createElement('summary'),box=document.createElement('details'),p=document.createElement('p');title.textContent='Related example · '+note.title;p.textContent=note.body;box.append(title,p,a);f.append(box)}
}
function arrive(){
 mount();let n=+$('#index').value,source=Number(location.hash.slice(1).replace('slide-',''));
 if(n===30||n===73)all('[data-choice]').forEach((e,i)=>{e.dataset.scenario=(n===30?['hold','push','rotate']:['clan-push','clan-hold','clan-change'])[i]});
 if(!alias[source])return;
 let chart=$('#chart'),apply=()=>{if($('#chart')!==chart)return;
 if(source===58)$('[data-choice="1"]').click();
 if(source===72)$('[data-choice="2"]').click();
 if(source===51){$('#inspect').value='cue1';$('#inspect').dispatchEvent(new Event('change'))}
 if(source===63)$('#status').textContent='Compare the rim first. Confirm departure before reconsidering A.';
 if(source===65)$('#status').textContent='Inspect the covering BB and compare its reply options.';
 };
 if(!chart||chart.dataset.ready)apply();else{const ob=new MutationObserver(()=>{if(chart.dataset.ready){ob.disconnect();apply()}});ob.observe(chart,{attributes:true,attributeFilter:['data-ready']})}
}
window.addEventListener('hashchange',arrive);arrive();
