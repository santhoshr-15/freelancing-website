// The animated wrapper and the interactive link have separate transforms.
// Static markup is the resting pose, so a failed script never hides services.
export function setupToss() {
  const root = document.querySelector('#services.toss');
  if (!root || root.dataset.mounted || !Element.prototype.animate || !window.IntersectionObserver) return;
  root.dataset.mounted = 'true';
  const $ = s => root.querySelector(s);
  const stage = $('.toss-stage');
  const replay = $('.toss-replay');
  const slots = Array.from(root.querySelectorAll('.toss-slot'));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  const small = matchMedia('(max-width:960px)');
  const controller = new AbortController();
  const opts = {signal:controller.signal};
  const running = new Set();
  const stop = () => { root.classList.remove('toss-ready'); for (const a of running) a.cancel(); running.clear(); };
  function animate(target, frames, duration, delay=0, easing='ease-in-out') {
    const a = target.animate(frames, {duration,delay,easing,fill:'backwards'});
    running.add(a);
    a.onfinish = a.oncancel = () => running.delete(a);
  }
  function throwAll(){
    stop();
    if (reduced.matches) return;
    // Read the final layout first. Palm anchors are points in Artist's 420 x 420 viewBox.
    const art = $('.toss-art').getBoundingClientRect();
    const destinations = slots.map(el => el.getBoundingClientRect());
    const compact = small.matches;
    const duration = compact ? 480 : 640;
    const beat = compact ? 116 : 150;
    const handOffset = compact ? 7 : 12;
    const gesture = dir => [0, 9, -handOffset, 2, 0].map((angle,j)=>({
      transform:'rotate('+angle*dir+'deg)', offset:[0,.25,.48,.8,1][j]
    }));
    for(let i=0;i<4;i++){
      const dir = i%2 ? 1 : -1;
      const box = destinations[i];
      const launchX = art.left + art.width * (.5 + dir*.386);
      const launchY = art.top + art.height * .385;
      const dx = launchX - box.left - box.width/2;
      const dy = launchY - box.top - box.height/2;
      const arc = compact ? 34 : Math.min(135,art.height*.33);
      const frames = [];
      // Ballistic flight. A short overshoot gives the landing some weight.
      for(let f=0;f<=24;f++){
        const t=f/24;
        const x=dx*(1-t) + dir*22*Math.sin(Math.PI*t);
        const y=dy*(1-t) - 4*arc*t*(1-t);
        const spin=dir*(1-t)*(compact ? 23 : 52);
        const scale=.075+.925*(t*t*(3-2*t));
        frames.push({offset:.85*t,opacity:Math.min(1,t*4),transform:
          'translate('+x+'px,'+y+'px) rotate('+spin+'deg) scale('+scale+')'});
      }
      frames.push({offset:.92,opacity:1,transform:'translateY(3px) scale(1.018)'},
                  {offset:1,opacity:1,transform:'none'});
      animate(slots[i],frames,duration,112+i*beat,'linear');
      animate($(dir<0?'.toss-arm-left':'.toss-arm-right'),gesture(dir),beat*1.93,i*beat);
    }
    animate($('.toss-head'),[0,-6,5,-3,4,0].map(deg=>({transform:'rotate('+deg+'deg)'})),duration+3*beat);
    animate($('.toss-sparks'),[{opacity:0,transform:'scale(.55)'},{opacity:1,transform:'scale(1.13)'},{opacity:1,transform:'scale(1)'}],640,90);
  }
  // Reserve the final positions without a visible flash before the toss.
  if (!reduced.matches && stage.getBoundingClientRect().top > innerHeight) root.classList.add('toss-ready');
  const observer = new IntersectionObserver(([entry])=>{
    if (!entry.isIntersecting) return;
    observer.disconnect();
    root.classList.remove('toss-ready');
    if (entry.boundingClientRect.top>=-40 && !root.contains(document.activeElement)) throwAll();
  }, {rootMargin:'0px 0px -12% 0px'});
  observer.observe(stage);
  replay.hidden=false;
  replay.addEventListener('click',()=>{observer.disconnect();throwAll()},opts);
  root.addEventListener('focusin',event=>{if(event.target!==replay) stop()},opts);
  reduced.addEventListener('change',stop,opts);
  small.addEventListener('change',stop,opts);
  for (const link of root.querySelectorAll('.toss-link')){
    let frame=0;
    link.addEventListener('pointermove',e=>{
      if(!fine.matches || reduced.matches || frame) return;
      frame = requestAnimationFrame(()=>{
        frame=0;
        const b=link.parentElement.getBoundingClientRect();
        link.style.setProperty('--yaw',((e.clientX-b.left)/b.width-.5)*8+'deg');
        link.style.setProperty('--pitch',(.5-(e.clientY-b.top)/b.height)*7+'deg');
      });
    },opts);
    link.addEventListener('pointerleave',()=>{
      cancelAnimationFrame(frame);frame=0;
      link.style.removeProperty('--yaw');link.style.removeProperty('--pitch');
    },opts);
  }
  document.addEventListener('astro:before-swap',()=>{
    stop();observer.disconnect();controller.abort();delete root.dataset.mounted;
  },{once:true});
}
