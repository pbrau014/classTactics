SetDirectory[DirectoryName[$InputFileName]];
input=Import["paths.json","RawJSON"];
sample[pts_]:=Module[{fn=Interpolation[Map[{First[#],Rest[#]}&,pts],InterpolationOrder->1]},Table[N[fn[Min[i,Last[pts][[1]]]]],{i,0,180}]];
out=Map[Function[tracks,Map[sample,tracks]],input];
Export["motion.json",out,"RawJSON","Compact"->True];Print[{$Version,Length[out]}];Exit[]
