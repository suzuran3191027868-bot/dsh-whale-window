// Shared motion controller. Time is local to the visible instance, in milliseconds.
function createMotion(draw, {random=Math.random, trace=false}={}) {
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  const controller=new AbortController(), opt={signal:controller.signal};
  let enabled=true, visible=true, stopped=false, frame=0, last=-1, previous=-1, elapsed=0;
  let next=1550+random()*540, twice=false, override=-Infinity;
  const settings={eyes:true, breath:true, hair:true};
  const smooth=n=>{const v=Math.max(0,Math.min(1,n));return v*v*(3-2*v)};
  // The upper lid closes faster than it opens. Hold long enough for a single
  // closed frame even at 24 Hz. No resizing of the irises.
  function blink(dt) {
    if(dt<0 || dt>=312)return 0;
    return dt<103?smooth(dt/103):1-smooth((dt-139)/173);
  }
  function pose(ms,closure) {
    const t=ms/1000;
    const phase=2*Math.PI*t/4.9+.09*Math.sin(t*.77);
    const breath=settings.breath ? (.9*Math.sin(phase)+.1*Math.sin(2*phase)) : 0;
    const gust=(.75+.22*Math.cos(t*.84));
    const breeze=lag=>settings.hair?gust*(.74*Math.sin(1.59*t-lag)+.26*Math.sin(2.83*t-lag*1.47)):0;
    return {time:ms,blink:settings.eyes?closure:0,breath,breeze};
  }
  function reset(){draw({time:0,blink:0,breath:0,breeze:()=>0})}
  function live(){return enabled&&!stopped&&visible&&!reduce.matches&&!document.hidden&&Object.values(settings).some(Boolean)}
  function tick(now){
    frame=0;
    if(!live())return;
    if(previous>=0)elapsed+=Math.min(64,Math.max(0,now-previous));
    previous=now;
    if(elapsed>=next+312){
      twice=!twice && random()<.15;
      next+=twice ? 486+random()*110 : 3300+random()*3650;
    }
    const soon=elapsed>=next-50 || elapsed-override<340;
    if(last<0 || elapsed-last >=(soon?13:1000/30-.7)){
      draw(pose(elapsed,Math.max(blink(elapsed-next),blink(elapsed-override))));
      last=elapsed;
    }
    frame=requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);frame=0;last=previous=-1;
    if(live())frame=requestAnimationFrame(tick);else reset();
  }
  document.addEventListener('visibilitychange',sync,opt);
  window.addEventListener('pageshow',sync,opt);
  reduce.addEventListener('change',sync,opt);
  sync();
  const api={
    set(part,value){
      if (part==='all')enabled=!!value;
      else if(Object.hasOwn(settings,part))settings[part]=!!value;
      sync();
    },
    visible(value){if(visible!==!!value){visible=!!value;sync()}},
    once(){if(live()&&settings.eyes){override=elapsed;if(next<elapsed+700)next=elapsed+2300;}},
    dispose(){stopped=true;controller.abort();cancelAnimationFrame(frame)},
    get running(){return live()}
  };
  if(trace)api.sample=(t,x)=>{api.dispose();draw(pose(t,x??blink(t-1100)))};
  return api;
}
