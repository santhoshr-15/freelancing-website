// One fictional client brief is carried through all six stages. There are no
// hosting APIs, external requests, or executable snippets in the simulation.
export const lines=['Hi, how can I help?', 'I need a website.', 'What’s it for?', 'My café, Dawn.'];
export const runs=[8050,4700,4900,5350,4800,5750];
const cap=x=>Math.max(0,Math.min(1,x));
const part=(t,a,b)=>cap((t-a)/(b-a));
const smooth=x=>x*x*(3-2*x);
const mix=(a,b,p)=>a+(b-a)*p;
export const speaker=t=>t<.36?-1:Math.min(3,Math.floor((t-.36)/1.9));
export const scanY=t=>126+43*smooth(part(t,1.36,1.92))+43*smooth(part(t,2.72,3.28));
const checks=['Mobile','Menu','Contact'];
const sample=['<main>','<h1>Dawn Café</h1>','<a href="#menu">','  View menu','</a>','</main>'];
const code=sample.join('\n');
const typed=t=>code.slice(0,Math.floor(code.length*part(t,.42,4.38)));
function rect(c,x,y,w,h,r,fill){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill()
}
function dot(c,x,y,r,color){
 c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill()
}
function text(c,msg,x,y,size,color,align='left'){
 c.textAlign=align;c.font='bold '+size+'px Arial, sans-serif';c.fillStyle=color;c.fillText(msg,x,y)
}
function stroke(c,pts,col,w=3){
 c.beginPath();c.moveTo(...pts[0]);pts.slice(1).forEach(p=>c.lineTo(...p));c.lineWidth=w;c.strokeStyle=col;c.stroke()
}
function aura(c,x,y,r,col){
 const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'#ffe39000');dot(c,x,y,r,g)
}
function lamp(c,plan,t,on){
 const a=on?smooth(part(t,.12,.45)):0;
 const x=plan?342:223,y=145;
 c.save();
 c.translate(x,y);
 c.rotate(plan?.17:-.57);
 // Cover the pre-lit bulb so it reads as an unlit shade until arrival.
 c.fillStyle=plan?'#264858':'#712b17';
 c.beginPath();c.ellipse(0,0,plan?29:34,plan?9:12,0,0,Math.PI*2);c.fill();
 if(a){
   c.globalAlpha=a;
   const beam=c.createLinearGradient(0,0,0,165);
   beam.addColorStop(0,'#fffddda6');beam.addColorStop(1,'#ffce5300');
   c.fillStyle=beam;c.beginPath();c.moveTo(-24,0);c.lineTo(24,0);c.lineTo(92,166);c.lineTo(-91,166);c.fill();
   c.fillStyle='#fffcc4';c.beginPath();c.ellipse(0,0,28,9,0,0,Math.PI*2);c.fill();
   aura(c,0,8,72,'#ffffadd9');dot(c,0,2,10,'white')
 }
 c.restore()
}
// Mini browser renderer shared by the easel, IDE preview and final monitor.
function cafe(c,x,y,w,h,reveal=1){
 c.save();c.translate(x,y);c.scale(w/240,h/145);
 c.beginPath();c.rect(0,0,240,145);c.clip();
 const g=c.createLinearGradient(0,0,225,145);
 g.addColorStop(0,'#fff1ca');g.addColorStop(1,'#f7c482');
 rect(c,0,0,240,145,0,g);
 if(reveal>.05){
   rect(c,0,0,240,21,0,'#3a190f');
   dot(c,13,11,5,'#f9a359');text(c,'DAWN',24,15,11,'#ffefd9');
   for(let i=0;i<3;i++)rect(c,159+i*24,9,16,3,1,'#ffd6a1');
 }
 if(reveal>.3){
   dot(c,185,87,61,'#ec682d');
   c.save();c.translate(181,84);c.rotate(-.25);
   c.beginPath();c.ellipse(40,2,13,9,0,0,Math.PI*2);c.lineWidth=7;c.strokeStyle='#fff0d9';c.stroke();
   dot(c,0,3,40,'#9a4319');dot(c,0,0,40,'#fff3dc');dot(c,0,0,34,'#5e2811');dot(c,0,0,31,'#bd692d');
   for(let k=0;k<4;k++){
     c.fillStyle='#ffdfb3';c.beginPath();const a=-17+k*8,b=18-k*3;
     c.moveTo(0,a+10);c.bezierCurveTo(-b*1.7,a-5,-b*.9,a-14,0,a-2);
     c.bezierCurveTo(b*.9,a-14,b*1.7,a-5,0,a+10);c.fill()
   }
   stroke(c,[[0,-16],[0,21]],'#fff0d6',2.5);c.restore();
 }
 if(reveal>.53){text(c,'Dawn',13,63,34,'#381b10');text(c,'Café',13,95,34,'#381b10')}
 if(reveal>.8){rect(c,13,108,89,23,11,'#482417');text(c,'View menu',57,124,13,'#fff6e8','center')}
 c.restore()
}
function plan(c,t,on){
 const p=part(t,.42,4.1);
 c.save();c.transform(1,.022,-.422,1,306,190);
 rect(c,0,0,113,71,0,'#085a9a');
 for(let i=0;i<113;i+=10)stroke(c,[[i,0],[i,71]],'#2b80b6',1);
 for(let i=0;i<71;i+=10)stroke(c,[[0,i],[113,i]],'#2b80b6',1);
 const paths=[[[6,62],[6,7],[102,7],[102,62],[6,62]],[[6,18],[102,18]],[[14,28],[47,28]],[[14,36],[37,36]],[[14,45],[40,45],[40,54],[14,54],[14,45]],[[58,25],[95,25],[95,54],[58,54],[58,25],[95,54]]];
 paths.forEach((points,i)=>{
   const r=cap(p*6-i);if(!r)return;
   const f=r*(points.length-1),k=Math.floor(f),l=points.slice(0,k+1);
   if(k<points.length-1)l.push(points[k].map((v,j)=>mix(v,points[k+1][j],f-k)));
   stroke(c,l,i===4?'#ffe17e':'#e0fbff',2.8);
   if(r<1)dot(c,...l[l.length-1],3,'white')
 });
 c.restore();lamp(c,true,t,on)
}
function design(c,t,on){
 const p=part(t,.46,4.18);
 c.save();c.transform(1,.019,-.09,1,266,146);
 rect(c,0,0,146,125,0,'#f1c18b');
 c.save();c.globalAlpha=.37;stroke(c,[[10,19],[135,19],[135,105],[10,105],[10,19]],'#753b24');
 stroke(c,[[17,40],[54,40],[54,76],[17,76],[17,40]],'#7d4d34');dot(c,98,61,25,'#b47b55');c.restore();
 if(p>0){
   c.save();c.beginPath();
   // Successive brush passes reveal the finished design.
   for(let k=0;k<5;k++){const width=cap(p*5-k)*148;c.rect(k%2?147-width:-1,k*25-1,width,27)}
   c.clip();cafe(c,0,0,146,125);c.restore()
 }
 c.restore();lamp(c,false,t,on)
}
function develop(c,t){
 const p=part(t,.42,4.38);
 c.save();c.transform(1,-.05,0,1,221,127);
 rect(c,0,0,99,61,1,'#071129');
 if(t>0){
   const rows=typed(t).split('\n');
   rows.forEach((row,i)=>{
     const y=i*9+8;dot(c,4,y-2,1.1,'#7589bf');c.font='bold 7.5px monospace';
     c.fillStyle=['#91dcff','#ffaabd','#af97ff','#fff2a7','#7cffdc','#91dcff'][i];c.fillText(row,9,y);
     if(i===rows.length-1&&t%1<.66)rect(c,9+c.measureText(row).width,y-7,2,8,0,'white')
   })
 }
 c.restore();c.save();c.transform(1,-.119,0,1,329,119);
 rect(c,0,0,97,65,2,'#0a1029');
 if(t>0)cafe(c,0,1,97,64,p>.83?1:p>.33?.65:p>.15?.37:.12);else{
   text(c,'</>',49,40,26,'#84c8ff','center')
 }
 c.restore()
}
function refine(c,t){
 c.save();c.transform(1,.003,-.091,1,271,96);
 rect(c,-3,-1,168,146,10,'#013834');
 checks.forEach((name,i)=>{
   const y=30+i*43,q=part(t,.89+i*1.36,1.26+i*1.36);
   if(t>.25&&q<1&&t>.22+1.36*i)rect(c,2,y-18,158,37,7,'#146756');
   rect(c,12,y-13,27,27,6,q?'#62ffc4':'#35776b');rect(c,15,y-10,21,21,4,'#073633');
   if(q>0)stroke(c,[[18,y],[24,y+6],[24+14*q,y+6-17*q]],'#a1ff9c',4.5);
   text(c,name,50,y+6,22,q?'#e3ffed':'#aadace')
 });
 if(t>.18&&t<4){aura(c,82,scanY(t)-96,65,'#33e7bc55');stroke(c,[[5,scanY(t)-96+12],[154,scanY(t)-96+12]],'#83ffc88c',2)}
 c.restore()
}
function publish(c,t){
 const p=part(t,.78,4.19);
 c.save();c.translate(218,78);c.beginPath();c.roundRect(0,0,242,148,6);c.clip();
 rect(c,0,0,242,148,6,'#0d1022');
 if(p<1){
   text(c,t<.78?'Publish site':p<.44?'Building…':p<.86?'Uploading…':'Verifying…',121,65,25,'#fff3cf','center');
   rect(c,25,84,192,10,5,'#36364c');if(p)rect(c,25,84,192*p,10,5,'#ffad34');
   text(c,t<.78?'DAWN CAFÉ':Math.floor(p*100)+'%',121,122,17,'#ffbd53','center')
 }else{
   cafe(c,0,19,242,130);
   dot(c,13,10,4,'#62ef99');text(c,'dawn.example',24,14,12,'white');text(c,'LIVE',229,14,12,'#6ef3aa','right')
 }
 c.restore();
 if(t>.57&&t<1.32)aura(c,187,211,45,'#fff6b8');
 if(t>4.18&&t<5.37){
   const u=(t-4.18)/1.19;
   c.save();c.globalAlpha=1-u*u;
   for(let k=0;k<22;k++){
     const angle=k*2.4,d=(26+(k%5)*22)*u;
     dot(c,341+Math.cos(angle)*(110+d),158+Math.sin(angle)*(68+d)+72*u*u,3+k%3,['#ffe787','#ff8b59','#c0f4ff','#a0ffbb'][k%4])
   }
   c.restore()
 }
}
export function createScenes(root,stops){
 const bubble=root.querySelector('.jny-voice'),speech=root.querySelector('[data-speech]');
 const tasks=[null,plan,design,develop,refine,publish];
 const layers=stops.map(b=>b.querySelector('canvas')?.getContext('2d'));
 const captions=stops.map(b=>b.querySelector('.jny-readout'));
 function caption(el,str){
   if(el.textContent===str)return;
   el.hidden=!str;el.textContent=str
 }
 return function show(id,t,active){
   if(id===0){
     const k=active?speaker(t):-1;
     if(k<0){bubble.hidden=true;speech.textContent='';return}
     if(bubble.hidden||bubble.textContent!==lines[k]){
       bubble.dataset.side=k%2?'client':'guide';bubble.textContent=lines[k];bubble.hidden=false;
       speech.textContent=(k%2?'Client. ':'Designer. ')+lines[k]
     }
     return
   }
   const c=layers[id];c.clearRect(0,0,512,512);c.lineCap='round';c.lineJoin='round';
   tasks[id](c,t,active);
   let msg='';
   if(active&&t>.42){
     if(id===1)msg=t<4.1?'Sketching the layout':'Layout ready';
     if(id===2)msg=t<4.18?'Designing the page':'Design ready';
     if(id===3)msg=t<4.38?typed(t).split('\n').pop().trim()+'▍':'✓ Preview ready';
     if(id===4)msg=t<4?'Checking '+checks[Math.floor(t/1.36)].toLowerCase():'✓ All checks passed';
     if(id===5)msg=t<.78?'Publish site':t<4.19?'Deploying '+Math.floor(100*part(t,.78,4.19))+'%':'✓ Website live';
   }
   caption(captions[id],msg)
 }
}
