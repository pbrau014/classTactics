if(n===1||n===2)node('A','A approach','The CR watches A. Check whether the CR can also help the DD at C.',label(0,5,'A',19),230,92);
if(n===20){node('lower','Lower approach','The CR has a separate destination. Compare its arrival with the cutoff.',label(0,5,'Lower',15),284,292)}
if(n===10)node('return','Return check','If the other side stays to watch A, check the return before leaving.',label(0,5,'Return?',15),238,98);
if(n===62)node('departure','Eastern exit','Check the CR at the rim. Confirm a departure before revisiting the area.','<path d="M428 200H542" stroke="#922b34" stroke-dasharray="6 4" stroke-width="3"/>'+arrow(539,200,0,'#922b34'),0,0);

