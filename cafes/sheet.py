import sys,os
from PIL import Image
S=sys.argv[1]
m=[Image.open(f'{S}/m{i}.png').resize((260,563)) for i in range(8) if os.path.exists(f'{S}/m{i}.png')]
d=[Image.open(f'{S}/d{i}.png').resize((693,433)) for i in (0,1,2,3,4,5) if os.path.exists(f'{S}/d{i}.png')]
w=Image.new('RGB',(2080,563+866),'#333')
for i,x in enumerate(m): w.paste(x,(i*260,0))
for i,x in enumerate(d): w.paste(x,((i%3)*693,563+(i//3)*433))
w.save(f'{S}/sheet.jpg',quality=75)
