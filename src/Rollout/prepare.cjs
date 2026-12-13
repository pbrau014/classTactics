const fs=require('fs'),get=f=>fs.readFileSync('../Eight-Samples/'+f,'utf8').replace(/^\uFEFF/,'');
fs.writeFileSync('base.cjs',get('base.cjs').replace('+P[n].map','+(require("./extra.json")[n].course?P[n]:[]).map').replace('n==30&&i','false').replace('tracks:M[n]','tracks:require("./extra.json")[n].course?M[n]:[]'));
fs.writeFileSync('encode.py',get('encode.py').replace('index={}',"index={}\nX=get('extra')").replace(' base=Image',' pulse=not X[n]["course"]\n base=Image').replace('if not i or any','if pulse or not i or any').replace('   box=',`   if pulse:
    xy=[tuple(round(c*scale) for c in tracks[0][(i//60)*60])]
   box=`).replace('    team=',`    if pulse:
     radius=round(scale*(13+7*math.sin(i*math.pi/30)**2))
     g.ellipse((x-a-radius,y-b-radius,x-a+radius,y-b+radius),outline=223,width=round(scale*2))
     continue
    team=`).replace("n in ['64','30']","n=='55'"));
