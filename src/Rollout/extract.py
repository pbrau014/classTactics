import docx,sys,json
d=docx.Document(sys.argv[1])
t=[[[c.text for c in r.cells] for r in a.rows] for a in d.tables]
json.dump(t,open('tables.json','w'))
for i in [22,34,39]:print(t[i][0],t[i][1])
