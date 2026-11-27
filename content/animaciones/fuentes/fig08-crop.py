import json,math,os
from PIL import Image, ImageEnhance
D=r'C:/Users/FacuS/AppData/Local/Temp/claude/f29ac5e4819828b3/1746dd64-42c5-4baa-b349-ccbee25cb5f0/scratchpad/anim/data'
m=json.load(open(D+'/terreno-z11.json'));R=json.load(open(D+'/ramal-limpio.json'))
Z=m['z']
def px(lat,lon):
  r=math.radians(lat)
  return ((lon+180)/360*2**Z-m['x0'])*256, ((1-math.log(math.tan(r)+1/math.cos(r))/math.pi)/2*2**Z-m['y0'])*256
pts=[px(a,b) for a,b in R['line']]
xs=[p[0] for p in pts]; ys=[p[1] for p in pts]
cx,cy=(min(xs)+max(xs))/2,(min(ys)+max(ys))/2
h=min((max(ys)-min(ys))*1.2,(m["w"]-2)*955/1920); w=h*1920/955   # 2.01:1, ~10% margin (capped by mosaic width)
L,T=max(0,min(m["w"]-w,cx-w/2)),cy-h/2
im=Image.open(D+'/terreno-z11.jpg').crop((round(L),round(T),round(L+w),round(T+h)))
OW,OH=1920,955; s=OW/w
im=ImageEnhance.Contrast(im.resize((OW,OH),Image.LANCZOS)).enhance(1.08)
here=os.path.dirname(os.path.abspath(__file__))
im.save(here+'/terreno08.jpg',quality=88)
def P(lat,lon): x,y=px(lat,lon); return [round((x-L)*s,1),round((y-T)*s,1)]
out={'w':OW,'h':OH,'kmTotal':R['cum'][-1],
 'line':[P(a,b)+[k] for (a,b),k in zip(R['line'],R['cum'])],
 'stations':[dict(s_,xy=P(s_['lat'],s_['lon'])) for s_ in R['stations']],
 'pans':[dict(p,xy=P(p['lat'],p['lon'])) for p in R['pans']]}
open(here+'/fig08-data.js','w',encoding='utf-8').write('window.RAMAL='+json.dumps(out,ensure_ascii=False)+';')
print(round(L),round(T),round(w),round(h),s,[x['xy'] for x in out['stations']])
