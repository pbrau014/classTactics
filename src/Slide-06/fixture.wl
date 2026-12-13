SetDirectory[DirectoryName[$InputFileName]];
p={3,4}; len=Norm[p];
r=<|"units"->"diagram","start"->{0,0},"midpoint"->N[p/2],"length"->len,"arrival"->len,"end"->p|>;
If[Export["fixture.json",r,"RawJSON","Compact"->True]===$Failed,Exit[2]];
If[Import["fixture.json","RawJSON"]["length"]!=5,Exit[3]];
Print[{$Version,$SystemID,"round trip OK"}];Exit[0]
