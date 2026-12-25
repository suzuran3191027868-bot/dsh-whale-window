// Bind an illustration to the conversation frame without changing layout.
// A stale decode cannot replace newer scenery or reattach after unmount.
function createStage(body, listen) {
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const layer=document.createElement('div');
  const signal=makeIndicator();
  layer.className='ww-portrait';
  layer.setAttribute('aria-hidden','true');
  let frame=null, current=null, pending=null, serial=0, prefs, stopped=false;
  let onScreen=true;
  const intersection=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.target===frame){
      onScreen=entry.isIntersecting;
      current?.clock.visible(onScreen);
    }
  });
  const phaseWatch=new MutationObserver(refresh);
  const schemeWatch=new MutationObserver(refresh);
  // The transcript and composer share a width axis. Use only the card's
  // geometry, without tracking text, chat nodes or scrolling.
  let card=null;
  function alignSignal(){
    if(!frame || !card?.isConnected)return;
    const box=frame.getBoundingClientRect(),edge=card.getBoundingClientRect().right;
    const room=box.right-edge;
    signal.style.setProperty('--ww-card-end',(room>=52?edge-box.left:0)+'px');
    signal.toggleAttribute('data-tight',room<52);
  }
  const bounds=new ResizeObserver(alignSignal);
  schemeWatch.observe(body,{attributes:true,attributeFilter:['data-ds-dark-theme']});
  function drop(){
    serial++;pending=null;
    current?.clock.dispose();current=null;
    layer.remove();layer.replaceChildren();
  }
  function setFrame(target,composer){
    if(frame===target&&card===composer)return;
    bounds.disconnect();card=composer;
    phaseWatch.disconnect();intersection.disconnect();drop();signal.remove();
    frame=target;onScreen=true;
    if(!frame||stopped)return;
    frame.prepend(signal);
    bounds.observe(frame);if(card)bounds.observe(card);alignSignal();
    phaseWatch.observe(frame,{attributes:true,attributeFilter:['data-phase']});
    intersection.observe(frame);
    refresh();
  }
  function configure(){
    if(!current)return;
    for(const name of ['eyes','breath','hair']){
      if (current[name]!==prefs[name]) {
        current[name]=prefs[name];current.clock.set(name,prefs[name]);
      }
    }
    current.clock.visible(onScreen);
  }
  function refresh(){
    if(!frame?.isConnected||!prefs||stopped)return;
    const phase=frame.dataset.phase;
    const amount=phase==='hero'?prefs.home:phase==='active'?prefs.reading:0;
    signal.toggleAttribute('data-muted',!amount);
    if(!amount || reduce.matches || !(prefs.eyes||prefs.breath||prefs.hair)){
      if(current||pending)drop();
      return;
    }
    const selected=body.dataset.wwScene;
    const key=selected==='auto'?(body.hasAttribute('data-ds-dark-theme')?'night':'day'):selected;
    if(current?.key===key){
      if(layer.parentElement!==frame)frame.prepend(layer);
      configure();return;
    }
    if(pending===key)return;
    drop();pending=key;
    const stamp=serial;
    const url=getComputedStyle(body).getPropertyValue('--ww-'+key).trim();
    const image=new Image();
    image.onload=()=>{
      if(stamp!==serial||stopped||!frame?.isConnected)return;
      try{
        const canvas=document.createElement('canvas');
        const draw=makePortrait(canvas,image,key);
        const clock=createMotion(draw);
        current={key,clock};pending=null;
        configure();
        layer.dataset.art=key;
        layer.replaceChildren(canvas);
        frame.prepend(layer);
      } catch {drop()} // Leave the original CSS background in place.
    };
    image.onerror=()=>{if(stamp===serial)drop()};
    image.src=url.slice(4,-1).trim().replace(/^["']|["']$/g,'');
  }
  listen(reduce,'change',refresh);
  return {
    setFrame,
    update(values){prefs=values;refresh()},
    blink(){current?.clock.once()},
    dispose(){stopped=true;bounds.disconnect();phaseWatch.disconnect();schemeWatch.disconnect();intersection.disconnect();drop();signal.remove();frame=card=null}
  };
}
