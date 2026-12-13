const fs=require('fs');let s=fs.readFileSync('edition.cjs','utf8').replace('head=head.replace',`sub('window.onbeforeprint=stop;',read('printing.js'));
sub('window.onbeforeprint=null;', 'window.onbeforeprint=null;window.onafterprint=null;');
sub("$('#index').onchange=e=>location.hash=e.target.value;", "$('#index').onchange=e=>location.hash=e.target.value;let printButton=document.createElement('button');printButton.textContent='Print';printButton.id='printLesson';printButton.onclick=()=>window.print();$('nav').append(printButton);");
head=head.replace`);fs.writeFileSync('publish.cjs',s)
