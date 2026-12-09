"""Helpers to cut Chrome zoom captures into site photos. tri(): 3-up capture (480px columns). stitch(): stacked tiles."""
from PIL import Image
import os,glob
def shot(d,n): return Image.open(glob.glob(f'{d}/*-{n}.png')[0]).convert('RGB')
def save(im,slug,name,w=900,q=78):
    os.makedirs(f'{slug}/img',exist_ok=True)
    if im.width>w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    im.save(f'{slug}/img/{name}.webp',quality=q,method=6); return im.size
def tri(d,n,sizes,names,slug,crops=None):
    im=shot(d,n); sc=im.width/1440
    for k,((w,h),name) in enumerate(zip(sizes,names)):
        if not name: continue
        c=im.crop((round(k*480*sc)+1,1,round((k*480+w)*sc)-1,round(h*sc)-1))
        if crops and crops.get(name): 
            a=crops[name]; c=c.crop((int(a[0]*c.width),int(a[1]*c.height),int(a[2]*c.width),int(a[3]*c.height)))
        save(c,slug,name)
def stitch(d,ns,slug,name,w=1400,crop=None):
    ims=[shot(d,n) for n in ns]; S=Image.new('RGB',(ims[0].width,sum(i.height for i in ims))); y=0
    for i in ims: S.paste(i,(0,y)); y+=i.height
    if crop: S=S.crop(crop)
    return save(S,slug,name,w,80)
