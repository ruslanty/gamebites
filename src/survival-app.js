(function(){
  'use strict';
  const G=SurvivalGame,C=SurvivalContent,$=id=>document.getElementById(id),root=$('game');
  const incoming=G.parseLink(location.href,(navigator.language||'en').split('-')[0]);
  let lang=incoming.lang,seed=incoming.seed||G.randomSeed(),round=G.generate(seed),state=G.initial(),screen='intro',log=[],invalid=incoming.invalid,toastTimer;
  const tr=(key,params={})=>ChatGame.format(C.ui[key][lang],params),resource=k=>C.resources[k][lang],item=k=>C.items[k][lang];
  const online=SocialShare.online;
  function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
  function heading(text){const h=el('h1','',text);h.id='screen-title';h.tabIndex=-1;return h;}
  function btn(text,cls,fn){const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b;}
  function notify(text){const n=$('toast');clearTimeout(toastTimer);n.textContent=text;n.hidden=false;toastTimer=setTimeout(()=>n.hidden=true,3500);}
  function start(){state=G.initial();log=[];screen='day';render(true);}
  function fresh(){let next;do{next=G.randomSeed();}while(seed===next);seed=next;round=G.generate(seed);state=G.initial();log=[];invalid=false;screen='intro';if(online()){try{history.replaceState(null,'',G.buildLink(location.href,seed,lang));}catch(_){}}render(true);}
  function islandArt(){
    const art=el('div','survival-island');art.setAttribute('aria-hidden','true');
    // Simple authored geometric map, not a photograph or decorative icon library.
    art.innerHTML='<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg" fill="none"><path d="M18 54 Q67 40 116 54T212 54T302 54 M10 155Q56 141 101 155T195 155T310 155 M27 185Q64 174 102 185T178 185T287 185" stroke="#24124a" stroke-width="2" stroke-linecap="round" opacity=".42"/><path d="M31 127L65 87 114 60 169 65 195 40 248 72 289 116 254 157 194 174 105 163 58 148Z" fill="#ffd448" stroke="#24124a" stroke-width="3" stroke-linejoin="round"/><path d="M64 116L104 89 157 90 195 65 239 93 256 118 229 141 170 151 111 142Z" fill="#c9f28f" stroke="#24124a" stroke-width="3" stroke-linejoin="round"/><path d="M104 132L140 82 171 125Z" fill="#d5c3ff" stroke="#24124a" stroke-width="3" stroke-linejoin="round"/><path d="M145 130L193 70 229 128Z" fill="#ffb0d0" stroke="#24124a" stroke-width="3" stroke-linejoin="round"/><path d="M192 72V33L221 42 192 52" fill="#ff6e9e" stroke="#24124a" stroke-width="3" stroke-linejoin="round"/><path d="M34 99l22-9 13 9-22 8z" fill="white" stroke="#24124a" stroke-width="2"/><path d="M47 89V67L61 80 47 80" fill="#fff" stroke="#24124a" stroke-width="2" stroke-linejoin="round"/><circle cx="264" cy="32" r="15" fill="#ffd448" stroke="#24124a" stroke-width="2"/></svg>';
    return art;
  }
  function intro(){
    const hero=el('section','hero');hero.append(heading(tr('title')),el('p','',tr('subtitle')));root.append(hero);
    const board=el('section','survival-intro');const visual=el('div','survival-visual');visual.append(islandArt(),el('span','survival-badge',tr('duration')));
    const copy=el('div','survival-intro-copy');copy.append(el('h2','',tr('intro')),el('p','',tr('introDesc')),el('p','survival-goal',tr('ruleSignal')),el('p','survival-daily',tr('ruleDaily')));
    if(invalid)copy.append(el('p','duel-notice',tr('invalid')));copy.append(btn(tr('start')+' →','button primary',start));board.append(visual,copy);root.append(board);
  }
  function stats(s){
    const grid=el('div','survival-stats');
    for(const k of G.keys){const box=el('div','survival-stat');box.dataset.resource=k;const label=el('div','survival-stat-label');label.append(el('span','',resource(k)),el('strong','',`${s[k]}/${G.limits[k]}`));const cells=el('div','survival-meter');cells.setAttribute('aria-hidden','true');for(let i=0;i<G.limits[k];i++)cells.append(el('span',i<s[k]?'filled':''));box.append(label,cells);grid.append(box);}
    return grid;
  }
  function gear(s){const strip=el('div','survival-gear');strip.append(el('strong','',tr('inventory')));if(!s.gear.length)strip.append(el('span','survival-empty',tr('empty')));else for(const k of s.gear){const pill=el('span','survival-item',item(k));pill.dataset.item=k;strip.append(pill);}return strip;}
  function dayProgress(){const row=el('div','survival-days');row.setAttribute('aria-label',tr('day',{n:state.day+1}));for(let i=0;i<G.days;i++){const cell=el('span',i<state.day?'done':i===state.day?'current':'',i===6?'7 · ⚑':String(i+1));cell.setAttribute('aria-hidden','true');row.append(cell);}return row;}
  function deltas(out){const bar=el('div','survival-deltas');for(const k of G.keys){const chip=el('span','survival-change',`${resource(k)} ${out.next[k]}/${G.limits[k]}`);chip.dataset.change=out.delta[k]>0?'up':out.delta[k]<0?'down':'same';const v=out.delta[k];if(v)chip.append(el('b','',` ${v>0?'+':''}${v}`));bar.append(chip);}return bar;}
  function day(){
    const raw=round[state.day],q=G.localize(raw,lang),section=el('section','survival-board');
    const top=el('div','survival-top');top.append(el('strong','',tr('day',{n:state.day+1})),dayProgress());section.append(top,stats(state),gear(state));
    const stage=el('div','survival-stage');const event=el('div','survival-event');event.append(heading(q.title),el('p','survival-event-text',q.text));
    if(log.length){const prev=log[log.length-1],prevQ=G.localize(round[prev.day],lang),action=prevQ.options.find(x=>x.id===prev.id);const history=el('div','survival-last');history.append(el('strong','',tr('last')),el('p','',action.after));event.append(history);}
    const rules=el('details','survival-rules');rules.append(el('summary','',tr('rules')),el('p','',tr('ruleSignal')),el('p','',tr('ruleDaily')),el('p','',tr('costRule')),el('p','',tr('itemHelp')));event.append(rules);
    const options=el('div','survival-options');options.append(el('h2','',tr('choose')),el('p','survival-prediction',tr('after')));
    for(const o of q.options){const out=G.advance(state,raw,o.id);const b=btn('','survival-option',()=>{if(screen!=='day'||state.day!==out.next.day-1)return;log.push({day:state.day,id:o.id,after:out.next});state=out.next;screen=state.ending?'result':'day';render(true);});b.dataset.action=o.id;b.append(el('strong','survival-option-title',o.title),deltas(out));if(out.found)b.append(el('span','survival-find',tr('newItem',{item:item(out.found)})));if(out.bonus)b.append(el('span','survival-find',tr('bonus',{item:item(out.bonus)})));if(out.next.ending==='lost')b.append(el('span','survival-fatal',tr('fatal')));options.append(b);}
    stage.append(event,options);section.append(stage);root.append(section);
  }
  function dialog(value){$('dialog-title').textContent=tr('copy');$('share-value').value=value;$('close-dialog').textContent=tr('close');$('share-dialog').showModal();$('share-value').select();}
  function filename(){return `survival-${seed}.png`;}
  function share(){
    const result=tr('shareText',{ending:tr(state.ending),n:state.day,s:state.signal}),url=online()?G.buildLink(location.href,seed,lang):'';
    return SocialShare.share({title:tr('title'),text:url?result+' '+tr('challenge'):result,url,card:resultCanvas,filename:filename()},{copied:()=>notify(SocialShare.labels[lang].copied),manual:dialog});
  }
  function result(){
    const section=el('section','survival-result');const art=el('div','survival-result-art');art.dataset.ending=state.ending;
    const lead=el('div','survival-result-copy');lead.append(el('div','survival-result-number',`${state.day}/7`),heading(tr(state.ending)),el('p','',tr(state.ending+'Desc')));art.append(lead,islandArt());section.append(art);
    section.append(el('h2','survival-subtitle',tr('status')),stats(state),gear(state));
    const actions=el('div','actions survival-actions');actions.append(btn(tr('share')+' ↗','button primary',share),btn(tr('save'),'button secondary',saveImage),btn(tr('fresh'),'button secondary',fresh));section.append(actions,btn(tr('replay'),'text-button survival-replay',start));
    const journey=el('section','survival-log');journey.append(el('h2','',tr('log')));for(const entry of log){const q=G.localize(round[entry.day],lang),a=q.options.find(x=>x.id===entry.id),row=el('div','survival-log-row');row.append(el('span','survival-log-day',String(entry.day+1).padStart(2,'0')),el('div','survival-log-text'));row.lastChild.append(el('strong','',q.title),el('p','',a.after));journey.append(row);}section.append(journey);root.append(section);
  }
  function resultCanvas(){const canvas=document.createElement('canvas');canvas.width=canvas.height=1080;const c=canvas.getContext('2d');if(!c)throw Error('canvas');c.textBaseline='top';
    function wrap(s,x,y,w,size,weight,maxLines=3){let lines;for(;size>=20;size-=2){c.font=`${weight} ${size}px system-ui`;lines=[];let line='';for(const word of s.split(/\s+/)){const next=line?line+' '+word:word;if(line&&c.measureText(next).width>w){lines.push(line);line=word;}else line=next;}if(line)lines.push(line);if(lines.length<=maxLines&&lines.every(l=>c.measureText(l).width<=w))break;}lines.forEach((l,i)=>c.fillText(l,x,y+i*(size+9)));return y+lines.length*(size+9);}
    c.fillStyle='#f9edff';c.fillRect(0,0,1080,1080);c.fillStyle=state.ending==='rescued'?'#c9f28f':state.ending==='stranded'?'#ffd448':'#ffb0d0';c.fillRect(42,42,996,504);c.strokeStyle='#24124a';c.lineWidth=5;c.strokeRect(42,42,996,504);c.fillStyle='#24124a';wrap(tr('title'),78,78,920,42,850,2);wrap(`${state.day}/7`,78,168,920,140,900,1);let y=wrap(tr(state.ending),78,333,920,63,900,2);wrap(tr(state.ending+'Desc'),78,y+10,920,29,650,2);
    G.keys.forEach((k,i)=>{const x=42+(i%2)*510,y=570+Math.floor(i/2)*154;c.fillStyle='#fff';c.fillRect(x,y,486,134);c.strokeRect(x,y,486,134);c.fillStyle='#24124a';wrap(resource(k),x+20,y+15,445,30,750,1);wrap(`${state[k]} / ${G.limits[k]}`,x+20,y+52,445,54,900,1);});c.fillStyle='#24124a';wrap('GameBites',42,1004,650,36,900,1);return canvas;
  }
  async function saveImage(){try{await SocialShare.save(resultCanvas,filename());}catch(_){notify(tr('imageError'));}}
  function render(focus=false){document.documentElement.lang=lang;document.title=tr('title')+' · GameBites';$('brand').href='index.html?lang='+lang;$('brand').setAttribute('aria-label',tr('allGames'));$('languages').setAttribute('aria-label',tr('language'));for(const b of $('languages').querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.lang===lang));root.replaceChildren();({intro,day,result})[screen]();if(focus){$('screen-title')?.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}}
  $('languages').addEventListener('click',e=>{const l=e.target.closest('button')?.dataset.lang;if(!C.languages.includes(l)||l===lang)return;lang=l;try{const u=new URL(location.href);u.searchParams.set('lang',l);history.replaceState(null,'',u.href);}catch(_){}render();});$('close-dialog').addEventListener('click',()=>$('share-dialog').close());render();
})();
