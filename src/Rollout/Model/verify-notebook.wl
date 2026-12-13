SetDirectory[DirectoryName[$InputFileName]];
nb=Get["Routes.nb"];If[Head[nb]=!=Notebook,Exit[1]];
Print[Length[Cases[nb,Cell[_,"Input"],Infinity]]];
Get["rebuild.wl"];
