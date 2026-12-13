let fs=require('fs'),s=fs.readFileSync('build.cjs','utf8');
s=s.replace('const css=',`p=p.replace('ctx.canvas.remove()', 'ctx.canvas.remove();ctx.canvas.height=1;window.chartSurface=null').replace("if(n===6){","if(n===6){");
const css=`);fs.writeFileSync('build.cjs',s)
