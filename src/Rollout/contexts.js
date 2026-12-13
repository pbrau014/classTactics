if(n===30){
 let desc=mode===0?'The group remains near the rim. A stationary contact does not establish intent.':mode===1?'One group approaches while another can remain in place. Compare the two observations separately.':step<120?'Watch the lower passage. A turn alone does not prove departure.':'Alternative · If the group stops, keep checking the exit. If it continues away, reassess coverage. A return needs a new report.';
 $('#local').textContent=desc;
 els.get(String(mode+1)).desc=desc;
}
if(n===64&&mode&&step>=60)$('#local').textContent='The CR still owns the exit. If it leaves without a confirmed handoff, mark the gap uncovered.';
if(n===59&&mode===3)$('#state').textContent='One base · Both entrances lack confirmed help.';
if(n===19)els.get('BB').desc=()=>['Accept A only. B still needs a separate reply.','Accept B only. A remains without a reserve.','Neither request has an assigned reserve.',step<120?'A owns the current request.':'Release A before taking the later request at B.'][mode];
if(n===47)els.get('CR').desc=()=>mode===1&&step>=120?'You accepted the request. Report your readiness to the DD.':'No transfer. Your reply has not been confirmed.';
if(n===62&&step<120)$('#state').textContent='The last confirmed report places the CR inside A.';

