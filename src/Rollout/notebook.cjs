const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'');fs.mkdirSync('Model',{recursive:true});let r=read('../Slide-06/model.wl').split('Export[')[0]+ 'Export["route6.json",r,"RawJSON","Compact"->True];\n',m=read('motion.wl').split('Print[')[0];
let paths={...require('./paths.json'),...require('../Eight-Samples/paths.json')};fs.writeFileSync('Model/paths.json',JSON.stringify(paths));
fs.writeFileSync('Model/rebuild.wl',r+m+`
If[Length[out] != 45 || Length[r["A"]["frames"]] != 130 || Length[r["B"]["frames"]] != 299, Print["Frame count failed"];Exit[1]];
Print[{$Version, Length[out], r["speed"]}];`);
fs.writeFileSync('Model/Routes.nb',`Notebook[{
Cell["Three-class playbook | Diagram time", "Title"],
Cell["Open this notebook beside paths.json and rebuild.wl. Evaluate the input cells in order. Positions are illustrative diagram units. The six-second charts use 30 samples per second plus the initial position. For stationary charts the coordinates index successive teaching highlights. They do not imply travel.", "Text"],
Cell["Rebuild the two paths of source 6 and the remaining 45 chart schedules", "Section"],
Cell[BoxData[RowBox[{"SetDirectory","[",RowBox[{"NotebookDirectory","[","]"}],"]"}]],"Input"],
Cell[BoxData[RowBox[{"Get","[","\\"rebuild.wl\\"","]"}]],"Input"],
Cell["Compare the two source 6 trajectories at their shared rim", "Section"],
Cell[BoxData[RowBox[{"ListLinePlot","[",RowBox[{"{",RowBox[{"pts","[[","1","]] ",",","pts","[[","2","]] ",",","pts","[[","3","]]"}],"}"}],"]"}]],"Input"],
Cell["Run node verify.cjs in this directory for the exported numerical comparison.", "Text"]}]`.replaceAll('"]] "','"]]"'));
fs.writeFileSync('Model/expected.json',JSON.stringify({route6:require('../Slide-06/model.json'),motion:{...require('./motion.json'),...require('../Eight-Samples/motion.json')}}));
