(function(){
  'use strict';
  const G=DilemmaGame,C=DilemmaContent,$=id=>document.getElementById(id),root=$('game');
  const incoming=G.parseLink(location.href,(navigator.language||'en').split('-')[0]);
  const state={lang:incoming.lang,seed:incoming.seed||G.randomSeed(),other:incoming.a,choices:incoming.b||[],screen:incoming.b?'result':'intro',returned:!!incoming.b,invalid:incoming.invalid,step:0};
  let round=G.generate(state.seed),toastTimer;
  const tr=(key,params={})=>ChatGame.format(C.ui[key][state.lang],params);
  const online=SocialShare.online;
  function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
  function heading(text){const h=el('h1','',text);h.id='screen-title';h.tabIndex=-1;return h;}
  function btn(text,cls,fn){const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b;}
  function notify(text){const n=$('toast');clearTimeout(toastTimer);n.textContent=text;n.hidden=false;toastTimer=setTimeout(()=>n.hidden=true,3500);}
  function show(screen){state.screen=screen;render(true);}
  function start(){state.step=0;state.choices=[];state.returned=false;show('question');}
  function cleanURL(){try{const u=new URL(location.href);u.search='?lang='+state.lang;u.hash='';history.replaceState(null,'',u.href);}catch(_){} }
  function fresh(){const old=state.seed;do{state.seed=G.randomSeed();}while(state.seed===old);round=G.generate(state.seed);Object.assign(state,{other:null,choices:[],step:0,returned:false,invalid:false});cleanURL();show('intro');}
  function replay(){Object.assign(state,{choices:[],step:0,returned:false});if(state.other)state.other=null;cleanURL();start();}
  function localFriend(){state.other=[...state.choices];state.choices=[];state.step=0;state.returned=false;show('intro');}
  function intro(){
    const hero=el('section','hero');hero.append(heading(tr('title')),el('p','',tr('subtitle')));root.append(hero);
    const panel=el('section','duel-intro');const art=el('div','duel-art');art.setAttribute('aria-hidden','true');art.append(el('span','duel-sticker first','A'),el('span','duel-vs','VS'),el('span','duel-sticker second','B'));
    const copy=el('div','duel-intro-copy');copy.append(el('h2','',tr('intro')),el('p','',tr(state.other?'invite':'introDesc')));if(state.invalid)copy.append(el('p','duel-notice',tr('invalid')));copy.append(btn(tr('start')+' →','button primary',start));panel.append(art,copy);root.append(panel);
  }
  function question(){
    const q=G.localize(round[state.step],state.lang),panel=el('section','duel-question');
    const top=el('div','question-top');top.append(el('span','',tr('question')),el('span','',`${state.step+1} / ${G.roundLength}`));const progress=el('div','progress');progress.setAttribute('role','progressbar');progress.setAttribute('aria-label',tr('question'));progress.setAttribute('aria-valuemin','0');progress.setAttribute('aria-valuemax',String(G.roundLength));progress.setAttribute('aria-valuenow',String(state.step));
    for(let i=0;i<G.roundLength;i++)progress.append(el('span',i<state.step?'done':i===state.step?'current':''));panel.append(top,progress,heading(tr('title')),el('p','duel-context',q.context));
    const options=el('div','duel-options');q.options.forEach((o,i)=>{if(i===1)options.append(el('span','duel-or',tr('or')));const b=btn('','duel-option',()=>{state.choices[state.step]=o.id;state.choices.length=state.step+1;if(state.step+1===G.roundLength)show('result');else{state.step++;show('question');}});b.setAttribute('aria-pressed',String(state.choices[state.step]===o.id));b.append(el('span','duel-letter',i===0?'A':'B'),el('span','duel-reward',o.reward),el('span','duel-cost',o.cost));options.append(b);});panel.append(options);
    const bottom=el('div','question-bottom');const back=btn(tr('back'),'back',()=>{if(state.step>0){state.step--;show('question');}else show('intro');});bottom.append(back,el('span','round-hint',tr('sameRound')));panel.append(bottom);root.append(panel);
  }
  function dialog(value,title=tr('copy')){$('dialog-title').textContent=title;$('share-value').value=value;$('close-dialog').textContent=tr('close');$('share-dialog').showModal();$('share-value').focus();$('share-value').select();}
  function fallback(result=false){const labels=SocialShare.labels[state.lang];return {copied:()=>notify(result?labels.copied:tr('copied')),manual:text=>dialog(text,result?labels.copy:tr('copy'))};}
  function link(comparison){return G.buildLink(location.href,state.seed,state.lang,comparison?state.other:state.choices,comparison?state.choices:null);}
  function filename(){return `would-you-rather-${state.seed}.png`;}
  function share(comparison){
    if(!online()){notify(tr('offline'));return;}
    if(comparison)return shareResult(G.compare(state.other,state.choices));
    const url=link(false);
    return SocialShare.share({title:tr('title'),text:tr('shareText'),url,fallbackText:url},fallback());
  }
  function shareResult(r){
    const url=online()?(r?link(true):G.buildLink(location.href,state.seed,state.lang)):'';
    const text=r?tr('compareText',{n:r.total}):tr('shareText');
    return SocialShare.share({title:tr('title'),text,url,card:()=>resultCanvas(r),filename:filename()},fallback(true));
  }
  function reviewChoice(o,label){const p=el('div','duel-review-choice');p.append(el('span','duel-review-label',label),el('strong','',o.reward),el('p','',o.cost));return p;}
  function result(){
    const r=state.other?G.compare(state.other,state.choices):null,section=el('section','duel-result');
    const art=el('div','duel-result-art');if(r){art.append(el('div','duel-result-number',`${r.total} / 7`),heading(tr('comparison')),el('p','',tr('compareDesc',{n:r.total})));const marks=el('div','duel-marks');r.matches.forEach(v=>{const m=el('span',v?'match':'different',v?'✓':'×');m.setAttribute('aria-hidden','true');marks.append(m);});art.append(marks);}else art.append(el('div','duel-result-number','7 / 7'),heading(tr('result')),el('p','',tr('resultDesc')));section.append(art);
    const actions=el('div','actions');if(online()){actions.append(btn(tr(r?'shareBack':'share')+' ↗','button primary',()=>share(!!r)),btn(tr('copy'),'button secondary',()=>SocialShare.copy(link(!!r),fallback())));}else if(!r){actions.append(btn(tr('local'),'button primary',localFriend));}
    if(!r||!online())actions.append(btn(SocialShare.labels[state.lang].share+' ↗',r?'button primary':'button secondary',()=>shareResult(r)));
    actions.append(btn(tr('download'),'button secondary',()=>saveImage(r)),btn(tr('fresh'),'button secondary',fresh));section.append(actions);if(online())section.append(el('p','friend-note',tr('privacy')));section.append(btn(tr('repeat'),'text-button',replay));
    const review=el('section','duel-review');review.append(el('h2','',tr(r?'reviewBoth':'review')));
    round.forEach((raw,i)=>{const q=G.localize(raw,state.lang),item=el('article','duel-review-item');item.append(el('h3','',`${i+1}. ${q.context}`));const choices=el('div','duel-review-choices');const own=q.options.find(o=>o.id===state.choices[i]);if(!r)choices.append(reviewChoice(own,tr('yours')));else if(r.matches[i])choices.append(reviewChoice(own,'✓ '+tr('both')));else{choices.append(reviewChoice(own,tr(state.returned?'friend':'yours')),reviewChoice(q.options.find(o=>o.id===state.other[i]),tr(state.returned?'yours':'friend')));}item.append(choices);review.append(item);});section.append(review);root.append(section);
  }
  function resultCanvas(r){
    const canvas=document.createElement('canvas');canvas.width=canvas.height=1080;const c=canvas.getContext('2d');if(!c)throw Error('canvas');
      c.fillStyle='#f9edff';c.fillRect(0,0,1080,1080);c.fillStyle='#24124a';c.textBaseline='top';
      function wrap(s,x,y,width,size,weight,maxLines=4){let lines;for(;size>=20;size-=2){c.font=`${weight} ${size}px system-ui`;lines=[];let row='';for(const word of s.split(/\s+/)){const next=row?row+' '+word:word;if(row&&c.measureText(next).width>width){lines.push(row);row=word;}else row=next;}if(row)lines.push(row);if(lines.length<=maxLines&&lines.every(l=>c.measureText(l).width<=width))break;}lines.forEach((line,i)=>c.fillText(line,x,y+i*(size+8)));return y+lines.length*(size+8);}
      c.fillStyle='#ffd448';c.fillRect(40,40,1000,245);c.strokeStyle='#24124a';c.lineWidth=4;c.strokeRect(40,40,1000,245);c.fillStyle='#24124a';wrap(tr('title'),76,65,930,60,900,2);wrap(r?`${r.total} / 7 — ${tr('comparison')}`:tr('review'),76,197,930,43,800,1);
      for(let i=0;i<7;i++){const q=G.localize(round[i],state.lang),o=q.options.find(o=>o.id===state.choices[i]),y=311+i*97;c.fillStyle=i%2?'#d5c3ff':'#ffffff';c.fillRect(40,y,1000,84);c.strokeRect(40,y,1000,84);c.fillStyle='#24124a';wrap(`${i+1}.`,57,y+14,52,36,900,1);wrap(o.reward,125,y+9,850,30,800,2);if(r)wrap(r.matches[i]?'✓':'×',984,y+21,45,33,900,1);}
      wrap('GameBites',40,1003,950,35,900,1);return canvas;
  }
  async function saveImage(r){try{await SocialShare.save(()=>resultCanvas(r),filename());}catch(_){notify(tr('imageError'));}}
  function render(focus=false){document.documentElement.lang=state.lang;document.title=tr('title')+' · GameBites';$('brand').href='index.html?lang='+state.lang;$('brand').setAttribute('aria-label',tr('allGames'));$('languages').setAttribute('aria-label',tr('language'));for(const b of $('languages').querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.lang===state.lang));root.replaceChildren();({intro,question,result})[state.screen]();if(focus){$('screen-title')?.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}}
  $('languages').addEventListener('click',e=>{const l=e.target.closest('button')?.dataset.lang;if(!C.languages.includes(l)||l===state.lang)return;state.lang=l;try{const u=new URL(location.href);u.searchParams.set('lang',l);history.replaceState(null,'',u.href);}catch(_){}render();});$('close-dialog').addEventListener('click',()=>$('share-dialog').close());render();
})();
