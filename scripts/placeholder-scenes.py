"""Compose placeholder scenes for the website from the Ponipop app's own layers and cut-outs."""
import json,sys
from pathlib import Path
from PIL import Image
APP=Path('/workspace/ponipop/app/Ponipop/Resources'); P=APP/'Placeholders'
W=16.0; H=12.0; PX=100   # 16 x 12 wu = 4:3, 1600x1200
def im(n): return Image.open(P/f'{n}.png').convert('RGBA')
def strip(names):
    ims=[im(n) for n in names]; w=sum(i.width for i in ims); h=max(i.height for i in ims)
    s=Image.new('RGBA',(w,h)); x=0
    for i in ims: s.paste(i,(x,h-i.height)); x+=i.width
    return s
def scene(place,x0,actors,out):
    L=json.load(open(APP/f'{place}_layout.json')); c=Image.new('RGBA',(int(W*PX),int(H*PX)),(158,216,240,255))
    for l in L['layers'].get('far',[]):
        s=strip(l['images']); h=l['top']-l['bottom']; k=h*PX/s.height; s=s.resize((int(s.width*k),int(h*PX)),Image.LANCZOS)
        off=int(min(max(0,s.width-W*PX),x0*l['parallax']*PX)); c.alpha_composite(s.crop((off,0,off+int(W*PX),s.height)),(0,int((H-l['top'])*PX)))
    ws=[im(n) for n in L['layers']['wall']]; tot=sum(i.width for i in ws); k=52*PX/tot
    x=0
    for i in ws:
        r=i.resize((round(i.width*k),round(i.height*k)),Image.LANCZOS); px=int(x*k-x0*PX)
        t=Image.new('RGBA',c.size); t.paste(r,(px,c.height-r.height)); c.alpha_composite(t); x+=i.width
    for f in L['fixtures']:
        img=f.get('image') or (f.get('states') or [{}])[0].get('image')
        if f['type']=='flower': img='prop_'+f['item']
        if not img or f.get('painted') or f['type']=='trailer' or not (P/f'{img}.png').exists(): continue
        r=f['rect']; put(c,im(img),r['x']-x0,r['y'],r['w'],r['h'])
    for n,x,y,h,flip in actors:
        i=im(n); i=i.transpose(Image.FLIP_LEFT_RIGHT) if flip else i; w=h*i.width/i.height; put(c,i,x-w/2,y,w,h)
    c.convert('RGB').save(out,quality=88); print(out,c.size)
def put(c,i,x,y,w,h):
    i=i.resize((max(1,int(w*PX)),max(1,int(h*PX))),Image.LANCZOS); t=Image.new('RGBA',c.size); t.paste(i,(int(x*PX),int((H-y-h)*PX))); c.alpha_composite(t)
o=Path(sys.argv[1])
scene('meadow',22.5,[('meadow_duck',9.5,1.75,1.0,False),('horse_pony_dun',3.2,1.3,4.2,False),('person_noor',6.2,1.2,3.4,False),('pet_dog_collie',14.9,1.0,1.4,True)],o/'scene-meadow.webp')
scene('barn',35.5,[('horse_chestnut',0,1.3,.01,False),('pet_cow_patch',11.2,1.2,4.2,False),('pet_calf_patch',7.6,1.1,2.5,False),('pet_goat_caramel',4.6,1.0,2.4,False),('person_mila',14.4,1.0,3.2,False),('pet_hen_cream',2.4,.9,1.0,False),('pet_chick_yellow',1.4,.9,.55,False),('pet_chick_yellow',3.3,.8,.55,True)],o/'scene-barn.webp')
scene('paddock',12.0,[('horse_chestnut',5.2,1.2,6.0,False),('horse_pony_dun',11.2,1.0,4.2,True),('person_zoe',14.2,.9,3.5,False)],o/'scene-paddock.webp')
scene('yard',34.0,[('horse_pony_dun',5.6,1.2,4.2,False),('person_ida',2.0,1.1,3.6,False),('person_mila',9.3,1.0,3.2,False)],o/'scene-yard.webp')
