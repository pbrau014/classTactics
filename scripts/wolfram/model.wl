root=DirectoryName[DirectoryName[DirectoryName[$InputFileName]]];
dir=FileNameJoin[{root,"src","Rollout","Model"}];
Get[FileNameJoin[{dir,"rebuild.wl"}]];
ref=AssociationMap[Import[FileNameJoin[{dir,#<>".json"}],"RawJSON"]&,{"motion","route6"}];
Export[FileNameJoin[{root,"data","exports","baseline.json"}],ref,"RawJSON","Compact"->True];
