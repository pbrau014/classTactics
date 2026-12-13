let printPosition=null,disclosures=[];
 window.onbeforeprint=()=>{
  stop();if(!ready||printPosition!==null)return;
  disclosures=all('main details').map(e=>[e,e.open]);printPosition=step;paint(0);
  if(n===75&&!assessed)$('#print').innerHTML='<h3>Record the initial judgment</h3><p>Describe DD1’s present view and the report needed from CR2. Compare the result only after committing your answer in the lesson.</p>';
 };
 window.onafterprint=()=>{if(printPosition===null||dead)return;let i=printPosition;printPosition=null;paint(i);elapsed=stamp(i);for(let [e,opened] of disclosures)e.open=opened;disclosures=[];};

