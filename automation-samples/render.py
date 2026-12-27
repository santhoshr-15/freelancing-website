import sys
from pathlib import Path
import subprocess
if len(sys.argv)==1:
 for sample in ('lead','support','invoice'):
  subprocess.run([sys.executable,__file__,sample],check=True)
 sys.exit()
slug=sys.argv[1]
"""Run from repo root with Pillow, numpy, FFmpeg and Montserrat regular/bold."""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path
import numpy as np, math, subprocess, os, functools
root=Path('public/workflows'); root.mkdir(exist_ok=True,parents=True)
fonts=Path(os.getenv('MONTSERRAT','automation-samples/fonts'))
@functools.lru_cache(None)
def font(s,b):
 return ImageFont.truetype(str(fonts/('Montserrat_700Bold.ttf' if b else 'Montserrat_400Regular.ttf')),s)
y,x=np.mgrid[:720,:1280]
v=np.exp(-((x-645)/650)**2-((y-370)/270)**2)
u=np.exp(-((x-980)/400)**2-((y-30)/260)**2)
bg=Image.fromarray(np.stack([7+34*v+25*u,4+12*v+9*u,22+79*v+56*u],2).astype('uint8'))
if slug=='support':bg=Image.fromarray(np.stack([6+4*v,9+49*v+10*u,28+56*v+68*u],2).astype('uint8'))
if slug=='invoice':bg=Image.fromarray(np.stack([18+66*v+44*u,6+13*v,32+54*v+32*u],2).astype('uint8'))
d=ImageDraw.Draw(bg)
for i in range(24,1280,32):
 for j in range(155,455,32): d.ellipse((i,j,i+2,j+2),'#49377b')
def txt(x,y,s,size,col='white',bold=1,a='lm'): d.text((x,y),s,font=font(size,bold),fill=col,anchor=a)
lav='#bbaaff'; mint='#76ead6'
txt(62,53,'M I T H O S',25);txt(253,53,'/   AUTOMATION',18,lav)
txt(1218,53,'n8n   +   Ollama      •      SAMPLE WORK',18,lav,1,'rm')
heading='From enquiry to reply draft'
names=['Enquiry','AI analysis','Validation','Team review']
titles=['A new website request','Ollama reads the brief','Check the suggested route','Ready for a person to review']
details=['“We run a salon in Chennai. Can clients book online?”','Suggested service   /   Website with booking','Valid service   /   Website      •      Next step   /   Review','Draft   /   Which services and time slots should clients see?']
if slug=='support':
 heading='Sort a support request'
 names=['Ticket','AI routing','Check queue','Staff review']
 titles=['A customer reports a duplicate charge','Ollama suggests a queue','Check the team name','Ready for the billing team']
 details=['“I was charged twice for order 204. Can you check?”','Category   /   Billing      •      Reason   /   Duplicate charge','Allowed queues   /   Billing, Delivery, Product','Suggested queue   /   Billing      •      No refund issued']
 lav='#8edfff'
if slug=='invoice':
 heading='Read a supplier invoice'
 names=['Invoice text','AI extraction','Cross-check','Staff review']
 titles=['Start with the invoice text','Ollama finds the fields','Match the source and check the sum','Ready for accounts to review']
 details=['INV-042    /    Print samples    /    INR 2,000 + 360 = 2,360','Invoice   /   INV-042      •      Total   /   INR 2,360','INR 2,000 + INR 360 = INR 2,360   •   Match','Draft record   /   INV-042      •      No payment made']
 lav='#ffb6db'
txt(60,116,heading,47)
p=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1280x720','-r','24','-i','-','-an','-vcodec','libx264','-threads','4','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-movflags','+faststart',str(root/(slug+'.mp4'))],stdin=subprocess.PIPE)
for f in range(336):
 t=f/24; k=min(3,int(t/3.25)); phase=t-k*3.25
 im=bg.copy(); d=ImageDraw.Draw(im)
 for i in range(3):
  x=190+i*300
  d.line((x+70,295,x+230,295),'#695592',3)
  z=max(0,min(1,(t-i*3.25-2.25)))
  if z:
   h=x+70+160*z
   d.line((x+70,295,h,295),mint,4)
   if z<1:d.ellipse((h-8,287,h+8,303),'white')
 for i,label in enumerate(names):
  x=190+i*300; col=mint if i<k else lav if i==k else '#7466a6'
  if i==k:
   w=81+5*math.sin(phase*4)
   d.rounded_rectangle((x-w,295-w,x+w,295+w),38,outline='#9076f3',width=2)
  d.rounded_rectangle((x-70,225,x+70,365),32,{'lead':'#5436ae','invoice':'#99396c','support':'#006782'}[slug] if i==k else '#15102e',col,3)
  if i==0 and slug=='invoice':
   d.rounded_rectangle((x-25,262,x+25,328),6,outline='white',width=4)
   for y1 in [279,294,309]: d.line((x-13,y1,x+13,y1),mint,4)
  elif i==0:
   d.rounded_rectangle((x-34,267,x+34,318),10,outline='white',width=4)
   d.line((x-21,318,x-21,330,x-7,318),'white',4)
   for a in [-15,0,15]:d.ellipse((x+a-3,290,x+a+3,296),mint)
  if i==1:
   for j in range(-7,8):
    a=6+23*abs(math.sin(j*.36+t*3))*math.cos(j*.18)
    d.rounded_rectangle((x+j*5-1,295-a,x+j*5+2,295+a),2,mint if j<0 else 'white')
  if i==2:
   d.polygon([(x,256),(x+39,295),(x,334),(x-39,295)],outline='white',width=4)
   d.line((x-15,295,x-4,306,x+15,283),mint,5)
  if i==3:
   d.ellipse((x-16,261,x+16,293),outline='white',width=4)
   d.arc((x-32,302,x+32,352),180,360,'white',4)
   d.line((x+14,286,x+22,294,x+39,273),mint,4)
  txt(x,410,label,26,'white' if i<=k else '#c9c0ec',1,'mm')
 d.rounded_rectangle((60,467,1220,657),28,'#131024','#584588',2)
 txt(96,513,'0'+str(k+1)+'   /   04',19,lav)
 txt(1180,513,'DEMO DATA   ·   NO MESSAGE SENT',16,mint,1,'rm')
 txt(96,563,titles[k],32)
 txt(96,613,details[k][:int(phase*48)+1],25,'#e1dbff',0)
 d.line((64,690,1216,690),'#342952',4);d.line((64,690,64+1152*f/335,690),lav,4)
 if f==298:im.save(root/(slug+'.webp'),quality=92)
 p.stdin.write(im.tobytes())
p.stdin.close();assert p.wait()==0
