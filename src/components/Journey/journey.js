import {createScenes,runs} from './scenes.js';
import {createGuide} from './guide.js';

// Foot positions on the six platforms, measured in their 512 x 512 sprite cells.
const marks=[[166,349],[207,356],[175,365],[201,318],[192,319],[109,311]];
const clamp=x=>Math.min(1,Math.max(0,x));
const ease=x=>clamp(x)**2*(3-2*clamp(x));
const mix=(a,b,q)=>a+(b-a)*q;
const dist=(a,b)=>Math.hypot(b.x-a.x,b.y-a.y);
const blend=(a,b,p)=>({x:mix(a.x,b.x,p),y:mix(a.y,b.y,p)});
export function mountJourney(root){
 const map=root.querySelector('.jny-map'),canvas=root.querySelector('.jny-guide');
 const stops=[...map.querySelectorAll('button')],notes=[...root.querySelectorAll('.jny-info p')];
 const draw=createGuide(canvas),rail=map.querySelectorAll('.jny-way path');
 const tourButton=root.querySelector('[data-tour]'),pauseButton=root.querySelector('[data-pause]'),replay=root.querySelector('[data-replay]');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const scope=new AbortController();
 const listen=(el,name,fn,opts={})=>el.addEventListener(name,fn,{...opts,signal:scope.signal});
 const show=createScenes(root,stops),tip=root.querySelector('.jny-tip');
 const names=stops.map(b=>b.querySelector('.jny-tag').textContent.replace(/^\d+\s*/,''));
 let hovered=-1,done=-1,queued=-1,sticky=false,tipTimer;
 let points=[],scale=1,pos,from,destination=0,active=0,phase='idle',clock=0,duration=0;
 let frame=0,last=0,cycle=0,heading=1,visible=false,paused=false,tour=false,started=false,hoverTimer;
 let risePose;
 let idlePose={id:0,t:.1,phase:0,walk:0,dir:1,weight:1};
 const sleeping=()=>!visible||document.hidden||paused||reduced.matches;
 function place(p,pose){
   pos=p;idlePose=pose;
   canvas.style.transform='translate3d('+(p.x-160*scale)+'px,'+(p.y-306*scale)+'px,0)';
   draw(pose);
 }
 function layout(){
   const box=map.getBoundingClientRect();
   if(!box.width)return;
   const oldScale=scale,oldWidth=points[0]?.width||0;
   points=stops.map((el,i)=>{
     const b=el.getBoundingClientRect();scale=b.width/512;
     return {x:b.left-box.left+marks[i][0]*scale,y:b.top-box.top+marks[i][1]*scale,width:b.width};
   });
   canvas.style.width=416*scale+'px';canvas.style.height=360*scale+'px';
   const dpr=Math.min(2.5,window.devicePixelRatio||1);
   canvas.width=Math.ceil(416*scale*dpr);canvas.height=Math.ceil(360*scale*dpr);
   // A continuous glowing switchback connects rows in both layouts.
   let d='M'+points[0].x+' '+points[0].y;
   for(let i=1;i<6;i++){
     const a=points[i-1],b=points[i];
     if(b.x>a.x){
       d+=' C'+(a.x+a.width*.51)+' '+(a.y+a.width*.12)+' '+(b.x-b.width*.36)+' '+(b.y-b.width*.12)+' '+b.x+' '+b.y;
     }else{
       const right=box.width-box.width*.016,left=-a.width*.014,mid=b.y-b.width*(i===2?.728:.635);
       d+=' C'+(right+a.width*.08)+' '+a.y+' '+right+' '+mid+' '+(right-a.width*.51)+' '+mid+
        ' H'+(left+a.width*.33)+' Q'+left+' '+mid+' '+left+' '+(mid+a.width*.29)+' Q'+left+' '+b.y+' '+b.x+' '+b.y;
     }
   }
   rail.forEach(el=>el.setAttribute('d',d));
   if(!started){canvas.style.visibility='hidden';return}
   if(phase==='move' && oldWidth && Math.abs(oldScale-scale)>.001){arrive(destination);return}
   place(phase==='move'?pos:points[active],idlePose);
 }
 function state(){
   stops.forEach((b,i)=>{
     b.toggleAttribute('data-done',i<=done);
     b.toggleAttribute('data-next',i===done+1&&i!==destination);
   })
 }
 function describe(i){
   stops.forEach((b,k)=>{b.setAttribute('aria-pressed',String(k===i));notes[k].hidden=k!==i});
   state()
 }
 function clearTip(){
   clearTimeout(tipTimer);tip.hidden=true;tip.textContent='';
   stops.forEach(b=>b.removeAttribute('data-nudge'))
 }
 function tell(i,target,words){
   clearTip();stops[target].setAttribute('data-nudge','');
   const el=stops[i],w=map.clientWidth;
   tip.textContent=words;tip.hidden=false;
   const margin=tip.offsetWidth/2+4;
   tip.style.left=Math.max(margin,Math.min(w-margin,el.offsetLeft+el.offsetWidth/2))+'px';
   tip.style.top=(el.offsetTop+el.offsetHeight*.71)+'px';
   tipTimer=setTimeout(clearTip,2800)
 }
 function setTour(on){
   tour=on;
   tourButton.lastElementChild.textContent=on?'Stop tour':'Play all';
   tourButton.firstElementChild.textContent=on?'■':'▶';
 }
 function pause(value){
   paused=value;
   const word=value?'Resume motion':'Pause motion';
   pauseButton.title=word;pauseButton.setAttribute('aria-label',word);pauseButton.textContent=value?'▶':'Ⅱ';
   sync()
 }
 function sync(){
   root.toggleAttribute('data-still',sleeping());
   if(sleeping()){cancelAnimationFrame(frame);frame=0;last=0}
   else if(!frame&&phase!=='idle'){last=0;frame=requestAnimationFrame(tick)}
 }
 function complete(){
   if(active===done+1)done=active;
   state();
   if(tour&&active<5){request(active+1);return}
   if(queued===active+1){const next=queued;queued=-1;request(next);return}
   phase='idle';setTour(false)
 }
 function arrive(i){
   destination=active=i;heading=1;clock=0;
   canvas.style.visibility='visible';
   const still=reduced.matches;
   phase=still?'idle':'act';
   const t=still?runs[i]/1000:0;
   show(i,t,true);
   place(points[i],{id:i,t,phase:0,walk:0,dir:1,weight:still?1:0});
   if(still)complete()
 }
 function depart(){
   from={...pos};
   const to=points[destination];heading=to.x>=from.x?1:-1;
   phase='move';clock=0;duration=Math.min(1700,Math.max(640,dist(from,to)/scale*1.37));
 }
 function request(i,force=false){
   if(!points.length)return;
   if(!force&&started&&i===destination)return;
   if(!started&&i!==0)return;
   clearTip();queued=-1;
   show(active,active<=done?runs[active]/1000:0,false);
   destination=i;describe(i);
   if(!started){
     started=true;pos={x:-map.getBoundingClientRect().left-65*scale,y:points[0].y};
     canvas.style.visibility='visible';
   }
   if(reduced.matches){arrive(i);sync();return}
   if(phase==='move'||pos.x<0)depart();
   else if(i===active&&force){arrive(i)}
   else if(phase!=='rise'){
     risePose=idlePose;phase='rise';clock=0;duration=300;
   }
   sync()
 }
 function tick(now){
   frame=0;if(sleeping())return;
   if(last&&now-last<1000/32){frame=requestAnimationFrame(tick);return}
   const dt=last?Math.min(110,now-last):0;last=now;clock+=dt;
   if(phase==='rise'){
     const q=clock/duration;
     place(points[active],{...risePose,weight:risePose.weight*(1-ease(q))});
     if(q>=1)depart()
   }else if(phase==='move'){
     const u=clamp(clock/duration),q=mix(u,ease(u),.4),target=points[destination];
     const p=blend(from,target,q),span=dist(from,target)/scale,arc=Math.sin(Math.PI*q);
     const leap=from.x<0?0:Math.min(1,span/820);
     p.y-=scale*arc*(leap*102);
     const stride=Math.min(1,Math.sin(u*Math.PI)*4);
     cycle+=dt*(from.x<0?.018:.021)*stride;
     place(p,{id:destination,t:clock/1000,phase:cycle,walk:stride,dir:heading,weight:0});
     if(u===1)arrive(destination);
   }else if(phase==='act'){
     const t=clock/1000;
     show(active,t,true);
     place(points[active],{id:active,t,phase:0,walk:0,dir:1,weight:ease(t/.35)});
     if(clock>=runs[active]){complete();return}
   }
   if(phase!=='idle'&&!frame)frame=requestAnimationFrame(tick)
 }
 // Only the immediately following unfinished scene can be queued. Later
 // requests never change the current stage or start a new animation.
 function manual(i,source){
   clearTimeout(hoverTimer);
   if(paused&&source==='hover')return;
   if(paused&&source!=='click')return;
   if(paused)pause(false);
   if(i>done+1){
     const next=Math.max(done+1,destination+1);
     if(i===next&&destination===done+1){
       setTour(false);queued=i;sticky=source!=='hover';
       tell(i,i,names[i]+' starts after '+names[destination]+'.');
     }else{
       if(!sticky)queued=-1;
       tell(i,next,'One step at a time. '+names[next]+' comes next.');
     }
     return
   }
   if(i===destination&&phase!=='idle'){queued=-1;clearTip();return}
   queued=-1;setTour(false);clearTip();
   request(i,i===destination)
 }
 stops.forEach((el,i)=>{
   listen(el,'pointermove',ev=>{
     if(ev.pointerType!=='mouse'||tour||!visible||hovered===i)return;
     hovered=i;clearTimeout(hoverTimer);
     hoverTimer=setTimeout(()=>{if(!tour&&visible&&el.matches(':hover'))manual(i,'hover')},220)
   });
   listen(el,'pointerleave',()=>{
     hovered=-1;clearTimeout(hoverTimer);
     if(queued===i&&!sticky){queued=-1;clearTip()}
   });
   listen(el,'click',()=>manual(i,'click'));
   listen(el,'focus',()=>{if(el.matches(':focus-visible'))manual(i,'key')});
   listen(el,'keydown',ev=>{
     const cols=points[2].x<points[1].x?2:3;
     const dir={ArrowLeft:-1,ArrowRight:1,ArrowDown:cols,ArrowUp:-cols}[ev.key];
     if(!dir)return;
     ev.preventDefault();
     const next=Math.max(0,Math.min(5,i+dir));stops[next].focus()
   })
 });
 listen(tourButton,'click',()=>{
   clearTimeout(hoverTimer);clearTip();queued=-1;
   if(tour){setTour(false);return}
   pause(false);setTour(true);request(0,true)
 });
 listen(replay,'click',()=>{clearTimeout(hoverTimer);setTour(false);pause(false);request(destination,true)});
 listen(pauseButton,'click',()=>pause(!paused));
 listen(reduced,'change',()=>{setTour(false);pause(false);if(started)request(destination,true);sync()});
 listen(document,'visibilitychange',sync);
 stops.forEach((_,i)=>show(i,0,false));
 describe(0);layout();
 const resize=new ResizeObserver(layout);resize.observe(map);
 const enter=new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting;
   if(visible&&!started&&(entry.intersectionRatio>=.15||entry.boundingClientRect.top<=0)){
     root.classList.add('jny-enter');request(0,true)
   }
   sync()
 },{threshold:[0,.15,.45]});
 enter.observe(map);sync();
 return ()=>{clearTimeout(tipTimer);scope.abort();resize.disconnect();enter.disconnect();cancelAnimationFrame(frame);clearTimeout(hoverTimer)}
}
