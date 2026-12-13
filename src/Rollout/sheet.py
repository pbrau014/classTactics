from PIL import Image
out=Image.new('RGB',(1200,900))
for i,n in enumerate([1,4,7,16,26,30,38,45,52,62,74,78]):
 im=Image.open(str(n)+'.jpg');out.paste(im.resize((400,225)),(400*(i%3),225*(i//3)))
out.save('proof.jpg',quality=92)
