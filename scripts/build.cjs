const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),src=path.join(root,'src','Rollout');
execFileSync(process.execPath,['publish.cjs'],{cwd:src,stdio:'inherit'});
fs.mkdirSync(path.join(root,'dist'),{recursive:true});
for(const f of ['Three-Class-Playbook.html','Three-Class-Print.pdf'])fs.copyFileSync(path.join(src,f),path.join(root,'dist',f));
