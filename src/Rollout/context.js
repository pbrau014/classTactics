if(spec){
 let stage=Math.floor(step/60),note=spec.v[mode];
 if(n===26)note=mode?'No sighting. The gap remains unverified.':stage===0?'Search only. No live position.':stage===1?'CR confirmed at T1.':'Last seen at T1. Current position unknown.';
 if(n===62){note=!mode?'The contest continues.':step<60?'The CR has not cleared the rim.':step<120?'Watch the rim. Await confirmation.':'Departure confirmed. Recheck A before changing duties.';$('#alt').textContent=step>=120&&mode?'Alternative · Reassess entry only while the CR remains outside. A new sighting inside restores the contest.':'The original duty stays in effect.'}
 if(n===47)note=mode===1&&stage>=2?'CR accepts. Review control separately.':'No confirmed transfer yet.';
 if(n===20&&mode===2&&stage<3)note='No reply yet. Compare the next stop with the cutoff.';
 if(n===75&&!shown&&!mode){note='Record your initial judgment before revealing the outcome.';$('#alt').textContent='Confirm the initial reading before comparing results.'}
 if(n===8&&mode)note='The gap link is unavailable. Check another connection.';
 if(n===28||n===59){let e=els.get('cue3');e.g.style.visibility=mode===1?'hidden':'';if(mode===1){e.desc='One base only. Review A.';$('#state').textContent=stage===3?'Return to A. The second objective is inactive.':state();if(stage===3)move('cue3',635,94);e.g.style.visibility='visible';e.g.querySelector('text').textContent='—';e.g.setAttribute('aria-label','Inactive objective');e.name='Inactive objective'}else{e.g.querySelector('text').textContent='B';e.name='B';e.g.setAttribute('aria-label','B')}refresh()}
 if(n===36){let e=els.get('CR');e.g.style.display=mode===2?'none':'';if(mode===2)inspect.querySelector('option[value="CR"]')?.remove();else refresh()}
 if(n===36&&mode===2)note='No confirmed helper. Return to the last verified edge.';
 $('#local').textContent=note;
}
