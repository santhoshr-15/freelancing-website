import {speaker,scanY} from './scenes.js';
// All measurements use the 512-unit artwork cell. The origin is at the feet.
// The same skeleton is used while walking, sitting down and operating a tool.
const mix=(a,b,t)=>a+(b-a)*t;


const {sin,cos,PI}=Math;
function joint(a,b,length,bend) {
  const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;
  const q=bend*Math.sqrt(Math.max(0,length*length-d*d/4))/d;
  return [(a[0]+b[0])/2+dy*q,(a[1]+b[1])/2-dx*q];
}
export function createGuide(canvas){
 const c=canvas.getContext('2d');
 const paths=new Map();
 function shape(data,paint,edge,w=1){
   if(!paths.has(data))paths.set(data,new Path2D(data));
   const p=paths.get(data);
   if(paint){c.fillStyle=paint;c.fill(p)}
   if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke(p)}
 }
 function oval(x,y,w,h,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,PI*2);c.fill()}
 function grad(x,y,u,v,...colors){
   const g=c.createLinearGradient(x,y,u,v);colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));return g
 }
 function line(a,b,size,paint){
   c.strokeStyle=paint;c.lineWidth=size;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()
 }
 function tube(a,b,w,dark,mid,light){
   const dx=b[0]-a[0],dy=b[1]-a[1],k=w/(2*(Math.hypot(dx,dy)||1));
   line(a,b,w,grad(a[0]-dy*k,a[1]+dx*k,a[0]+dy*k,a[1]-dx*k,dark,mid,light))
 }
 function leg(hip,seat,phase,walk,far){
   const k=sin(phase)*36*walk;
   const foot=[mix(k+(far?8:-9),far?70:49,seat),-10-Math.max(0,cos(phase))*17*walk-(far?5:0)];
   const knee=joint(hip,foot,48,1);
   const colors=far?['#110f23','#231f3d','#393256']:['#18142b','#34304d','#5e537e'];
   tube(hip,knee,28,...colors);tube(knee,foot,23,...colors);
   c.save();c.translate(...foot);c.rotate(-.28*cos(phase)*walk);
   shape('M-10 -5 L7 -5 Q12 1 22 2 Q28 4 25 9 L-11 9Z',grad(0,-5,0,10,'#aba8dd','#ffffff','#b5b5d6'),'#423566',1.5);
   shape('M-10 6H24M6 -3L1 2H10','#ffffff','#7761be',2.3);c.restore()
 }
 function face(x,y,tilt,t,talk){
   c.save();c.translate(x,y);c.rotate(tilt);
   const skin=grad(-25,-18,23,22,'#864638','#c77b53','#ffbf8a');
   shape('M-23 -3 Q-25 -30 2 -30 Q25 -28 24 -6 L30 4 Q32 7 24 9 Q23 27 11 27 Q-18 26 -23 -3Z',skin,'#713a3b',1);
   shape('M-19 4 Q-36 -9 -27 -29 Q-23 -41 -10 -39 Q10 -51 28 -33 Q36 -21 18 -16 Q7 -14 -2 -17 L-9 5 L-14 6 L-20 20Z',grad(-15,-45,8,-2,'#675182','#241831','#100f21'),'#30203f',2);
   for(const [u,v,r] of [[-24,-23,10],[-16,-33,12],[-2,-37,11],[10,-36,12],[22,-30,10],[-25,-14,8]]){
     oval(u,v,r,r*.87,grad(u-4,v-r,u,v+5,'#59436c','#22162d','#161226'))
   }
   shape('M-29 -32 Q-25 -43 -14 -43 M-7 -46 Q4 -52 11 -47',null,'#d2a7f1',1.6);
   oval(-12,4,6.8,8.3,'#e99b73');oval(-13,4,3.9,4.7,'#b05c48');
   oval(-11,10,2.3,2.3,'#edeeff');
   const blink=t%3.16>3.02;
   shape('M6 -10 Q13 -14 19 -10',null,'#311923',3.5);
   if(blink)line([9,-2],[18,-2],2.2,'#371724');
   else{oval(14,-2,5.2,6,'#fff4e8');oval(16,-2,3.4,5.4,'#221326');oval(17,-4,1.5,1.5,'white')}
   oval(6,7,7,3,'#e988615e');
   if(talk){oval(18,15,5.6,2+3*Math.abs(sin(t*11)),'#5b2232');oval(18,14,4,1.1,'#fff2e5')}
   else shape('M12 13 Q16 17 21 14',null,'#742d32',2);
   c.restore();
 }
 function arm(shoulder,hand,far){
   const elbow=joint(shoulder,hand,42,-1);
   const fabric=far?['#443084','#6e4abd','#9772e5']:['#6746b2','#ae8dfc','#e4d4ff'];
   tube(shoulder,elbow,23,...fabric);tube(elbow,hand,19,...fabric);
   const cuff=[mix(hand[0],elbow[0],.19),mix(hand[1],elbow[1],.19)];
   line(cuff,hand,15,'#7650ca');
   oval(hand[0]+3,hand[1]-1,9,8,grad(hand[0],hand[1]-8,hand[0],hand[1]+7,'#ffbd8d','#c5724b'));
   oval(hand[0]+1,hand[1]-6,4.6,3.2,'#ffbc89')
 }
 function tool(id,x,y,t){
   c.save();c.translate(x+5,y-1);
   if(id===1){c.rotate(sin(t*10)*.15);line([-10,-24],[10,14],5,'#22203c');line([-8,-20],[5,5],4,'#ffaa29');line([9,12],[12,17],2,'#fff')}
   if(id===2){line([-13,11],[37,-16],5,'#ffe1a8');line([29,-12],[39,-18],7,'#bcd1f5');line([39,-18],[50,-23],9,'#ffbd38');line([47,-21],[51,-23],5,'#fff')}
   if(id===4){
     line([-9,13],[20,-19],10,'#262138');line([-9,11],[19,-20],3,'#dcf1fc');
     oval(36,-38,30,30,'#1e293e');oval(36,-38,26,26,'#a5f5eb');oval(36,-38,23,23,grad(10,-55,50,-21,'#fff','#437987','#133b45'));
     if(t%1.36>.86||t>4)shape('M22 -39L32 -29L51 -50',null,'#99ffb6',6);else shape('M22 -38H49',null,'#a7fff6',3);shape('M17 -47Q25 -59 35 -58',null,'#fff',3)
   }
   c.restore()
 }
 return function draw({id,t,weight,phase,walk,dir}){
   c.resetTransform();c.clearRect(0,0,canvas.width,canvas.height);
   c.scale(canvas.width/416,canvas.height/360);c.translate(160,306);c.scale(dir,1);
   c.lineCap='round';c.lineJoin='round';
   const pose=weight;
   const seat=(id===0||id===3)?pose:0;
   const bob=walk*(3-4*Math.abs(cos(phase)))+sin(t*3)*1.45;
   const hip=[0,mix(-97,-68,seat)+bob];
   const lean=[3,17,9,14,11,9][id]*pose;
   const shoulder=[lean+3,hip[1]-63+lean*.25+sin(t*3)*1.4];
   const head=[shoulder[0]+6,shoulder[1]-36];
   const swing=sin(phase)*36*walk;
   const home=[shoulder[0]-6-swing,shoulder[1]+74-Math.abs(swing)*.43];
   const away=[shoulder[0]+17+swing,shoulder[1]+70-Math.abs(swing)*.35];
   // Two hands use different work targets. Each elbow follows the wrist.
   const says=id===0&&speaker(t)>=0&&speaker(t)%2===0&&t<7.75;
   const pass=Math.min(5,Math.max(0,(t-.46)*5/3.72));
   const sweep=1-Math.abs(pass%2-1);
   const cheer=Math.min(1,Math.max(0,(t-4.16)*3.4));
   const nearTargets=[
     says?[65+10*sin(4*t),-113+13*sin(4*t+.4)]:[50,-81],
     [78+13*sin(7*t)+5*sin(2*t),-158+38*Math.min(1,t/4)+4*cos(8*t)],
     [53+38*sweep,-173+Math.min(82,pass*17)],
     [80+6*sin(6*t),-115+3*sin(22*t)],
     [65+4*cos(3*t),scanY(t)-280],
     [mix(74,52,cheer),mix(-116+15*Math.exp(-((t-.75)**2)/.033),-205+7*sin(t*5),cheer)]
   ];
   const farTargets=[[52,-80],[58,-100],[29,-87],[96+5*cos(6*t),-118-3*sin(22*t)],[42,-88],[mix(30,66,cheer),mix(-89,-184,cheer)]];
   const toward=(from,to)=>[mix(from[0],to[0],pose),mix(from[1],to[1],pose)];
   const hand=toward(home,nearTargets[id]),other=toward(away,farTargets[id]);
   oval(8,0,49,9,'#06051955');oval(7,-2,32,6,'#0905156e');
   leg(hip,seat,phase+PI,walk,true);leg(hip,seat,phase,walk,false);
   arm([shoulder[0]+10,shoulder[1]],other,true);
   c.save();c.translate(...hip);c.rotate(Math.atan2(shoulder[0],hip[1]-shoulder[1]));
   shape('M-18 -64 Q-13 -78 13 -73 Q25 -70 25 -52 L24 -25 L29 -9 Q32 1 23 7 Q3 13 -24 5 Q-31 3 -28 -11Z',grad(-29,0,27,0,'#513890','#936ae4','#b99bff','#f2dfff'),'#4b2d8b',1.3);
   shape('M-25 -4 Q0 2 26 -4 L25 5 Q-2 10 -25 4Z','#7e5ac2');
   shape('M16 -56 L20 -37 M21 -54 L24 -40',null,'#faf3ff',1.8);
   shape('M-31 -48 Q-49 -54 -35 -74 Q-22 -87 9 -73 L19 -64 Q-13 -67 -31 -48Z',grad(-30,-81,-22,-48,'#e5cdff','#b197fd','#6140aa'),'#6c49ba',1.5);
   shape('M-22 -47 L-13 -58H-7L-16 -47ZM-14 -44L-5 -55H1L-8 -44Z','white');
   c.restore();
   const tilt=([-.08,.29,.03,.13,.05,t<1.1?.23:-.09][id]*pose)+.055*sin(t*(id===0?6:3));
   face(...head,tilt,t,says&&pose>.85);
   arm([shoulder[0]-7,shoulder[1]+4],hand,false);
   if(pose>.72)tool(id,...hand,t)
 };
}
