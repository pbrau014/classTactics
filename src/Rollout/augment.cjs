const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8');
let s=read('finish.cjs').replace('let sub=',read('lessons.js')+'\nlet sub=');
s=s.replace('head=head.replace',`sub(" ships.forEach(ship);",read('cues.js')+"\\n ships.forEach(ship);");
sub("step=i;moving.forEach(s=>move(s[0],...pos(s,i)));",read('directions.js'));
sub("if(n===62&&mode)move('R-CR'", "if(n===62){let e=els.get('departure').g;e.style.display=mode?'':'none';if(!mode)inspect.querySelector('option[value=departure]')?.remove();else if(!inspect.querySelector('option[value=departure]'))refresh()}if(n===62&&mode)move('R-CR'");
sub("if(n===62)move('R-CR'", "if(n===62)move('R-CR'");
sub("if(n===30||n===73)for", "if(n===30||n===73)for");
sub("if(n===73&&!help){$('#local')",read('contexts.js')+"\\n if(n===73&&!help){$('#local')");
sub("+' · direction','This arrow belongs to '", "+' · direction','This arrow belongs to '");
sub("if(n===1||n===2)node('B'", "if(n===1||n===2)node('B'");
sub("if(links[i]){","if(links[i]){");
sub("if(n===75&&!assessed){note=","if(n===75&&!assessed){note=");
sub("if(n===30)","if(n===30)");
head=head.replace`);fs.writeFileSync('edition.cjs',s)
