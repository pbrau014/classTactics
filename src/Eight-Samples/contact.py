from PIL import Image
out=Image.new('RGB',(1440,1620))
for j,n in enumerate([9,21,64,30,73,32,53,78]):out.paste(Image.open(str(n)+'.png').resize((720,405)),((j%2)*720,j//2*405))
out.save('all.png')
