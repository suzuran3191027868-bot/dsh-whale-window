/* DSH NEXT client module | 晴窗鲸语. No requests or message access. */
window.__ModuleLoader__.load({
  id: "dsh-client-ui-skin-whale-window",
  factory: () => {
    /* __MOTION__ */
    const css = __BUNDLED_CSS__;
    const storageKey = "dsh.skin.whale-window.preferences.v1";
    const labels = {dawn:"晨曦",day:"晴昼",sunset:"黄昏",night:"星夜"};
    const phases = Object.keys(labels);
    const times = phases.map(key=>key+"At");
    const schedule = {dawnAt:360, dayAt:540, sunsetAt:1020, nightAt:1200};
    const actions = {eyes:"眨眼",breath:"呼吸",hair:"发丝轻摆"};
    const defaults = {scene:"clock", ...schedule, material:"frost", home:92, reading:32, mini:true, eyes:true, breath:true, hair:true, ring:"both"};
    const clamp = (v, max, d) => Number.isInteger(v) && v >= 0 && v <= max ? v : d;
    const hhmm = value => [Math.floor(value/60),value%60].map(n=>String(n).padStart(2,"0")).join(":");
    const minutes = value => {
      if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) return null;
      const [h,m] = value.split(":").map(Number);
      return 60*h + m;
    };
    const validSchedule = s => times.every(k=>clamp(s[k],1439,null)!==null)
      && new Set(times.map(k=>s[k])).size === times.length;
    function getSchedule(p) {
      if (validSchedule(p)) return Object.fromEntries(times.map(k=>[k,p[k]]));
      // Upgrade v1.2 custom start times, making room for up to three hours of twilight.
      const {dayAt,nightAt} = p;
      if ("dawnAt" in p || "sunsetAt" in p || (dayAt===360 && nightAt===1080)
        || clamp(dayAt,1439,null)===null || clamp(nightAt,1439,null)===null || dayAt===nightAt) return schedule;
      const taken = new Set([dayAt,nightAt]);
      function twilight(start,previous) {
        const duration = Math.min(180,Math.max(1,Math.floor(((start-previous+1440)%1440)/2)));
        let time = (start-duration+1440)%1440;
        while (taken.has(time)) time=(time+1439)%1440;
        taken.add(time);
        return time;
      }
      return {dawnAt:twilight(dayAt,nightAt),dayAt,sunsetAt:twilight(nightAt,dayAt),nightAt};
    }
    function load() {
      let p;
      try {p=JSON.parse(localStorage.getItem(storageKey))} catch {}
      if (!p || typeof p!=="object") return {...defaults};
      const scheduled = Number.isInteger(p.dayAt) && Number.isInteger(p.nightAt);
      return {
        // Older profiles switch to local time on upgrade, keeping their other preferences.
        scene: scheduled && ["clock","auto",...phases].includes(p.scene) ? p.scene : defaults.scene,
        ...getSchedule(p),
        material: ["plain","frost","clear"].includes(p.material) ? p.material : defaults.material,
        home:clamp(p.home,100,defaults.home),
        reading:clamp(p.reading,60,defaults.reading),
        mini:p.mini!==false,eyes:p.eyes!==false,breath:p.breath!==false,hair:p.hair!==false,
        ring:["both","big","mini","off"].includes(p.ring)?p.ring:defaults.ring
      };
    }
    function mount() {
      const body = document.body;
      const scope = new AbortController();
      const listen = (node, type, f) => node.addEventListener(type, f, {signal:scope.signal});
      const stage = createStage(body,listen);
      const style = document.createElement("style");
      style.dataset.whaleWindow = "";
      style.textContent = css;
      document.head.append(style);
      let prefs = load();
      const anchor = document.createElement("button");
      anchor.className = "ww-perch";
      anchor.append(makeIndicator(true));
      anchor.type = "button";
      anchor.title = "晴窗鲸语 · 窗景设置";
      anchor.setAttribute("aria-label",anchor.title);
      anchor.setAttribute("aria-haspopup","dialog");
      anchor.setAttribute("aria-expanded","false");
      const panel = document.createElement("section");
      panel.className = "ww-menu";
      panel.setAttribute("popover","auto");
      panel.setAttribute("role","dialog");
      panel.setAttribute("aria-label","晴窗鲸语");
      panel.id = "ww-settings";
      anchor.setAttribute("aria-controls",panel.id);
      panel.innerHTML = `
        <div class="ww-heading"><span>晴窗鲸语</span><button type="button" aria-label="关闭" data-close>×</button></div>
        <div class="ww-choices ww-scenes" role="group" aria-label="窗景">
          <button type="button" data-scene="clock">随时间</button>
          <button type="button" data-scene="auto">随外观</button>
          ${phases.map(k=>`<button type="button" data-scene="${k}" class="ww-thumb" style="--ww-thumb:var(--ww-${k})" title="固定为${labels[k]}">${labels[k]}</button>`).join("")}
        </div>
        <div class="ww-clock">
          <div class="ww-times">
            ${phases.map(k=>`<label>${labels[k]}<input type="time" id="ww-${k}At" step="60" required aria-label="${labels[k]}开始时间"></label>`).join("")}
          </div>
          <div class="ww-next" role="status"></div>
        </div>
        <div class="ww-row"><span>界面材质</span></div>
        <div class="ww-choices" role="group" aria-label="界面材质">
          <button type="button" data-material="plain">原样</button>
          <button type="button" data-material="frost">磨砂</button>
          <button type="button" data-material="clear">清透</button>
        </div>
        <div class="ww-row"><label for="ww-home">首页背景浓度</label><output for="ww-home"></output></div>
        <input type="range" min="0" max="100" id="ww-home">
        <div class="ww-row"><label for="ww-reading">聊天背景浓度</label><output for="ww-reading"></output></div>
        <input type="range" min="0" max="60" id="ww-reading">
        <div class="ww-row ww-motion"><span>人物动效</span><button type="button" data-blink>试眨眼</button><span class="ww-reduced">系统已减少动态效果</span></div>
        <div class="ww-parts" role="group" aria-label="人物动效">
          ${Object.entries(actions).map(([k,label])=>`<label><input type="checkbox" id="ww-${k}">${label}</label>`).join("")}
        </div>
        <div class="ww-row ww-ring-row"><label for="ww-ring">思考图标</label>
          <select id="ww-ring"><option value="both">背景和头像</option><option value="big">仅背景</option><option value="mini">仅头像</option><option value="off">关闭</option></select>
        </div>
        <div class="ww-row ww-foot"><label><input type="checkbox" id="ww-mini">显示小鲸鱼娘</label>
          <button type="button" data-reset>恢复默认</button></div>`;
      body.append(panel);
      const q = sel => panel.querySelector(sel);
      const scenes = Array.from(panel.querySelectorAll("button[data-scene]"));
      const materials = Array.from(panel.querySelectorAll("button[data-material]"));
      const ranges = ["home","reading"];
      const status = q(".ww-next");
      let timer;
      function syncScene() {
        clearTimeout(timer);
        let scene = prefs.scene;
        if (scene === "clock") {
          const now = new Date();
          const m = now.getHours()*60 + now.getMinutes();
          // A custom schedule can straddle midnight. The last start wins until the first one tomorrow.
          const order = [...phases].sort((a,b)=>prefs[a+"At"]-prefs[b+"At"]);
          const index = order.findIndex(k=>prefs[k+"At"]>m);
          const nextPhase = order[index<0 ? 0 : index];
          scene = order[index<=0 ? order.length-1 : index-1];
          if (!status.hasAttribute("data-error")) {
            const next = "当前为"+labels[scene]+" · "+hhmm(prefs[nextPhase+"At"])+" 切换为"+labels[nextPhase];
            if (status.textContent !== next) status.textContent = next;
          }
          // Re-read local time at minute boundaries so DST and clock edits are respected.
          if (!document.hidden) timer = setTimeout(syncScene,60000-now.getSeconds()*1000-now.getMilliseconds()+5);
        }
        if (body.dataset.wwScene !== scene) body.dataset.wwScene = scene;
        stage.update(prefs);
      }
      listen(document,"visibilitychange",syncScene);
      listen(window,"focus",syncScene);
      listen(window,"pageshow",syncScene);
      listen(document,"resume",syncScene);
      const update = () => {
        body.setAttribute("data-whale-window","");
        q(".ww-clock").hidden = prefs.scene !== "clock";
        status.removeAttribute("data-error");
        for(const key of times) {
          const input=q("#ww-"+key);
          const value=hhmm(prefs[key]);
          if(input.value!==value) input.value=value;
        }
        syncScene();
        body.dataset.wwMaterial = prefs.material;
        body.toggleAttribute("data-ww-small",!prefs.mini);
        body.dataset.wwRing=prefs.ring;
        q("#ww-ring").value=prefs.ring;
        for (const key of ranges) {
          body.style.setProperty("--ww-"+key, prefs[key]+"%");
          q("#ww-"+key).value = prefs[key];
          q('output[for="ww-'+key+'"]').value = prefs[key]+"%";
        }
        q("#ww-mini").checked = prefs.mini;
        for(const k of Object.keys(actions)) q("#ww-"+k).checked=prefs[k];
        q("[data-blink]").disabled=!prefs.eyes;
        scenes.forEach(btn=>btn.setAttribute("aria-pressed",String(btn.dataset.scene===prefs.scene)));
        materials.forEach(btn=>btn.setAttribute("aria-pressed",String(btn.dataset.material===prefs.material)));
      };
      const save = () => {
        update();
        place();
        try {localStorage.setItem(storageKey,JSON.stringify(prefs))} catch {}
      };
      update();
      for (const key of times) {
        const input = q("#ww-"+key);
        listen(input,"input",()=>{
          const values=Object.fromEntries(times.map(k=>[k,minutes(q("#ww-"+k).value)]));
          if (!validSchedule(values)) {
            status.setAttribute("data-error","");
            status.textContent = Object.values(values).includes(null) ? "请填写完整的时间" : "四个开始时间不能重复";
            return;
          }
          Object.assign(prefs,values);
          save();
        });
        listen(input,"blur",()=>{if (status.hasAttribute("data-error")) update()});
      }
      for (const key of ranges) {
        listen(q("#ww-"+key),"input",e=>{prefs[key]=Number(e.target.value); save()});
      }
      listen(q("#ww-mini"),"change",e=>{prefs.mini=e.target.checked; save()});
      listen(q("#ww-ring"),"change",e=>{prefs.ring=e.target.value;save()});
      for(const k of Object.keys(actions)) listen(q("#ww-"+k),"change",e=>{prefs[k]=e.target.checked;save()});
      listen(q("[data-blink]"),"click",()=>stage.blink());
      scenes.forEach(btn=>listen(btn,"click",()=>{prefs.scene=btn.dataset.scene;save()}));
      materials.forEach(btn=>listen(btn,"click",()=>{prefs.material=btn.dataset.material;save()}));
      listen(q("[data-reset]"),"click",()=>{prefs={...defaults}; save()});
      const close = () => {if (panel.matches(":popover-open")) panel.hidePopover()};
      const place = () => {
        if (!panel.matches(":popover-open")) return;
        const r=anchor.getBoundingClientRect(), gap=10;
        const hero = anchor.closest('[data-phase="hero"]')?.getBoundingClientRect();
        // Keep the portrait visible while previewing skies on a wide home screen.
        const right = hero && hero.width >= 700 ? hero.left + hero.width * 0.48 : r.right;
        const left=Math.min(innerWidth-panel.offsetWidth-12, Math.max(12,right-panel.offsetWidth));
        const top=r.top-panel.offsetHeight-gap;
        panel.style.left=left+"px";
        panel.style.top=Math.max(12,Math.min(innerHeight-12-panel.offsetHeight,top>=12?top:r.bottom+gap))+"px";
      };
      listen(panel,"toggle",()=>{
        anchor.setAttribute("aria-expanded",String(panel.matches(":popover-open")));
        place();
      });
      listen(q("[data-close]"),"click",()=>{close(); anchor.focus({preventScroll:true})});
      listen(window,"resize",place);
      listen(anchor,"pointerdown",e=>e.stopPropagation());
      listen(anchor,"mousedown",e=>e.stopPropagation());
      // Native popover handles Escape, keyboard activation and click-away.
      anchor.popoverTargetElement = panel;
      listen(anchor,"click",e=>e.stopPropagation());
      listen(panel,"beforetoggle",e=>{if(e.newState==="open") requestAnimationFrame(place)});
      const attach=()=>{
        const target=document.querySelector('[data-conversation-variant="main"] [data-composer-card]');
        stage.setFrame(target?.closest('[data-phase="hero"],[data-phase="active"],[data-phase="settling"]')??null,target);
        if(target!==anchor.parentElement) {
          close();
          if(target) target.append(anchor); else anchor.remove();
        }
      };
      attach();
      // Watch only element changes when the composer is replaced. No text observers or polling.
      const observer=new MutationObserver(()=>{
        if(!anchor.isConnected) attach();
      });
      observer.observe(body,{subtree:true,childList:true});
      return ()=>{
        clearTimeout(timer);
        observer.disconnect(); scope.abort(); stage.dispose(); close(); anchor.remove(); panel.remove(); style.remove();
        for(const key of ranges)body.style.removeProperty("--ww-"+key);
        for(const key of ["data-whale-window","data-ww-scene","data-ww-material","data-ww-small","data-ww-ring"])body.removeAttribute(key);
      };
    }
    return {inject:["layout"],apply(ctx){ctx.effect(mount,"whale-window: appearance")}};
  },
  meta: () => ({stylesheets:{}})
});
