(function(){
  'use strict';
  const G=ReflexGame,C=ReflexContent,$=id=>document.getElementById(id),root=$('game');
  const incoming=G.parseLink(location.href,(navigator.language||'en').split('-')[0]);
  let lang=incoming.lang,seed=incoming.seed||G.randomSeed(),invalid=incoming.invalid,screen='intro',round=null,frame=0,toastTimer;
  const tr=(k,p={})=>ChatGame.format(C[k][lang],p),time=n=>n===null?'—':`${n} ${tr('ms')}`;
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
  function heading(text){const n=el('h1','',text);n.id='screen-title';n.tabIndex=-1;return n;}
  function btn(text,cls,fn){const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b;}
  function notify(text){const n=$('toast');clearTimeout(toastTimer);n.textContent=text;n.hidden=false;toastTimer=setTimeout(()=>n.hidden=true,3500);}
  function show(next){cancelAnimationFrame(frame);screen=next;render(true);if(next==='play')frame=requestAnimationFrame(tick);}
  function begin(){if(document.hidden)return;if(G.begin(round,performance.now()))show('play');}
  function start(){round=G.createRound(seed);invalid=false;begin();}
  function fresh(){const old=seed;do{seed=G.randomSeed();}while(seed===old);round=null;invalid=false;try{history.replaceState(null,'',G.buildLink(location.href,seed,lang));}catch(_){}show('intro');}
  function intro(){
    const hero=el('section','hero');hero.append(heading(tr('title')),el('p','',tr('subtitle')));root.append(hero);
    const panel=el('section','reflex-intro'),art=el('div','reflex-lights');art.setAttribute('aria-hidden','true');for(const p of ['red','yellow','green']){const light=el('span','reflex-light',p==='red'?'×':p==='yellow'?'!':'✓');light.dataset.phase=p;art.append(light);}
    const copy=el('div','reflex-intro-copy');copy.append(el('h2','',tr('intro')),el('p','',tr('rules')));if(invalid)copy.append(el('p','duel-notice',tr('invalid')));copy.append(btn(tr('start')+' →','button primary',start));panel.append(art,copy);root.append(panel);
  }
  function track(){const n=el('div','reflex-track');for(let i=0;i<G.attempts;i++){const a=round.history[i],item=el('span','',a?(a.outcome==='hit'?'✓':'×'):String(i+1));item.dataset.status=a?(a.outcome==='hit'?'hit':'miss'):i===round.history.length?'current':'pending';item.setAttribute('aria-label',`${tr('attempt')} ${i+1}${a?': '+tr(a.outcome):''}`);n.append(item);}return n;}
  function paintPad(){const pad=$('reflex-pad'),p=round.phase;pad.dataset.phase=p;$('reflex-signal').textContent=tr(p);$('reflex-hint').textContent=tr(p+'Hint');$('reflex-symbol').textContent=p==='red'?'×':p==='yellow'?'!':'✓';pad.setAttribute('aria-label',`${tr(p)}. ${tr(p+'Hint')}`);}
  function endAttempt(){show(round.phase==='result'?'result':'feedback');}
  function tick(){if(screen!=='play')return;if(document.hidden){G.interrupt(round);endAttempt();return;}const previous=round.phase;G.paint(round,performance.now());if(round.phase==='feedback'||round.phase==='result'){endAttempt();return;}if(previous!==round.phase)paintPad();frame=requestAnimationFrame(tick);}
  function press(){if(screen!=='play')return;if(document.hidden)G.interrupt(round);else G.press(round,performance.now());if(round.phase==='feedback'||round.phase==='result')endAttempt();}
  function play(){
    const section=el('section','reflex-play');section.append(heading(`${tr('attempt')} ${round.history.length+1} / ${G.attempts}`),track());
    const pad=el('button','reflex-pad');pad.id='reflex-pad';pad.type='button';const symbol=el('span','reflex-symbol');symbol.id='reflex-symbol';symbol.setAttribute('aria-hidden','true');const signal=el('strong','reflex-signal');signal.id='reflex-signal';const hint=el('span','reflex-hint');hint.id='reflex-hint';pad.append(symbol,signal,hint);
    pad.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;e.preventDefault();press();});pad.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)press();}});pad.addEventListener('click',e=>{if(e.detail===0)press();});section.append(pad);root.append(section);paintPad();
  }
  function feedback(){const a=round.history.at(-1),section=el('section','reflex-play');section.append(heading(`${tr('attempt')} ${round.history.length} / ${G.attempts}`),track());const card=el('div','reflex-feedback');card.dataset.status=a.outcome==='hit'?'hit':'miss';card.append(el('strong','reflex-signal',a.outcome==='hit'?time(a.ms):'×'),el('p','',tr(a.outcome)));section.append(card,btn(tr('next')+' →','button primary reflex-next',begin));root.append(section);}
  function dialog(value){$('dialog-title').textContent=SocialShare.labels[lang].copy;$('share-value').value=value;$('close-dialog').textContent=tr('close');$('share-dialog').showModal();$('share-value').focus();$('share-value').select();}
  const fallback=()=>({copied:()=>notify(SocialShare.labels[lang].copied),manual:dialog});
  const link=()=>G.buildLink(location.href,seed,lang),filename=()=>`reflex-rush-${seed}.png`;
  function share(r){return SocialShare.share({title:tr('title'),text:r.hits?tr('shareText',{avg:time(r.average),hits:r.hits}):tr('shareNone'),url:SocialShare.online()?link():'',card:()=>resultCanvas(r),filename:filename()},fallback());}
  async function save(r){try{await SocialShare.save(()=>resultCanvas(r),filename());}catch(_){notify(tr('imageError'));}}
  function result(){const r=G.result(round),section=el('section','reflex-result'),hero=el('div','reflex-result-art');hero.dataset.perfect=String(r.hits===G.attempts);hero.append(heading(tr('result')),el('strong','reflex-total',time(r.average)),el('p','',r.hits?tr('average'):tr('noHits')));if(r.hits===G.attempts)hero.append(el('p','',tr('perfect')));section.append(hero);
    const stats=el('div','reflex-stats');for(const [label,value] of [[tr('best'),time(r.best)],[tr('hits'),`${r.hits} / ${G.attempts}`],[tr('errors'),String(r.errors)]]){const s=el('div','reflex-stat');s.append(el('span','',label),el('strong','',value));stats.append(s);}section.append(stats,el('p','reflex-note',tr('detail')));
    const actions=el('div','actions');actions.append(btn(SocialShare.labels[lang].share+' ↗','button primary',()=>share(r)));if(SocialShare.online())actions.append(btn(tr('copy'),'button secondary',()=>SocialShare.copy(link(),fallback())));actions.append(btn(tr('download'),'button secondary',()=>save(r)),btn(tr('fresh'),'button secondary',fresh));section.append(actions,btn(tr('again'),'rush-replay reflex-replay',start));
    const review=el('section','reflex-review');review.append(el('h2','',tr('review')));round.history.forEach((a,i)=>{const row=el('div','reflex-row'),mark=el('span','reflex-mark',a.outcome==='hit'?'✓':'×');mark.dataset.status=a.outcome==='hit'?'hit':'miss';mark.setAttribute('aria-hidden','true');row.append(mark,el('span','',`${tr('attempt')} ${i+1}`),el('strong','',a.outcome==='hit'?time(a.ms):tr(a.outcome)));review.append(row);});section.append(review);root.append(section);
  }
  function resultCanvas(r){const canvas=document.createElement('canvas');canvas.width=canvas.height=1080;const c=canvas.getContext('2d');if(!c)throw Error('Canvas');const ink='#24124a';c.textBaseline='top';
    function panel(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h);c.strokeStyle=ink;c.lineWidth=4;c.strokeRect(x,y,w,h);}
    function text(s,x,y,width,size,weight=850){c.fillStyle=ink;for(;size>18;size-=2){c.font=`${weight} ${size}px system-ui`;if(c.measureText(s).width<=width)break;}c.fillText(s,x,y);}
    c.fillStyle='#f9edff';c.fillRect(0,0,1080,1080);text('GameBites',44,40,990,40,900);panel(44,112,992,450,r.hits===5?'#c9f28f':'#ffd448');text(tr('title'),76,145,930,54);text(time(r.average),76,245,930,150,900);text(r.hits?tr('average'):tr('noHits'),76,443,930,42);
    panel(44,586,486,182,'#bce7ff');panel(550,586,486,182,'#fff');text(tr('best'),66,610,440,35);text(time(r.best),66,668,440,65);text(tr('hits'),572,610,440,35);text(`${r.hits} / 5`,572,668,440,65);for(let i=0;i<5;i++){const a=round.history[i],x=44+i*202;panel(x,792,184,110,a.outcome==='hit'?'#c9f28f':'#ffb0d0');text(a.outcome==='hit'?time(a.ms):'×',x+12,828,160,38);}text(tr('result'),44,944,992,40);return canvas;
  }
  function render(focus=false){document.documentElement.lang=lang;document.title=tr('title')+' · GameBites';$('brand').href='index.html?lang='+lang;$('brand').setAttribute('aria-label',tr('allGames'));$('languages').setAttribute('aria-label',tr('language'));for(const b of $('languages').querySelectorAll('button')){b.setAttribute('aria-pressed',String(b.dataset.lang===lang));b.disabled=screen==='play';}root.replaceChildren();({intro,play,feedback,result})[screen]();if(focus){$(screen==='play'?'reflex-pad':'screen-title')?.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}}
  $('languages').addEventListener('click',e=>{const next=e.target.closest('button')?.dataset.lang;if(screen==='play'||!G.languages.includes(next)||next===lang)return;lang=next;try{const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u.href);}catch(_){}render();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&screen==='play'){G.interrupt(round);endAttempt();}});$('close-dialog').addEventListener('click',()=>$('share-dialog').close());render();
})();
