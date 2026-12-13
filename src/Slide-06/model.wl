SetDirectory[DirectoryName[$InputFileName]];
paths={{{45,210},{162,195},{303,211}},{{45,210},{13,275},{24,427},{142,427}},{{142,427},{269,427},{294,376},{303,211}}};
sample[c_]:=Module[{n=Length[c]-1},Table[Sum[Binomial[n,j] (If[j==0,1,u^j]) (If[j==n,1,(1-u)^(n-j)]) c[[j+1]],{j,0,n}],{u,0.,1.,1./2000}]];
pts=sample/@paths;
track[p_,turn_]:=Module[{s,f,t,end},
s=Prepend[Accumulate[Norm/@Differences[p]],0.];end=Last[s]/60;
f=Interpolation[Transpose[{s,p}],InterpolationOrder->1];
t=Sort[DeleteDuplicates[Join[Range[0,Floor[30 end]-1]/30.,{end},If[turn,{s[[2001]]/60},{}]]]];
<|"length"->Last[s],"frames"->Table[Join[{a},f[Min[Last[s],60 a]]],{a,t}]|>];
r=<|"speed"->60,"A"->track[First[pts],False],"B"->track[Join[pts[[2]],Rest[pts[[3]]]],True]|>;
Export["model.json",r,"RawJSON","Compact"->True];Print[FileByteCount["model.json"]];Exit[]
