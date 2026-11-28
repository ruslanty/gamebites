(function(){
  'use strict';
  const G=EmojiGame,C=EmojiContent,$=id=>document.getElementById(id),root=$('game');
  const incoming=G.parseLink(location.href,(navigator.language||'en').split('-')[0]);
  let lang=incoming.lang,seed=incoming.seed||G.randomSeed(),invalid=incoming.invalid,screen='intro',round=null,frame=0,toastTimer,feedback=null;
  const tr=(key,params={})=>ChatGame.format(C.ui[key][lang],params);
  const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
  function heading(text){const n=el('h1','',text);n.id='screen-title';n.tabIndex=-1;return n;}
  function btn(text,cls,fn){const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b;}
  function notify(text){const n=$('toast');clearTimeout(toastTimer);n.textContent=text;n.hidden=false;toastTimer=setTimeout(()=>n.hidden=true,3500);}
  function show(next){cancelAnimationFrame(frame);screen=next;render(true);if(next==='play')tick();}
  function start(){round=G.createRound(seed,performance.now());feedback=null;invalid=false;show('play');}
  function fresh(){const old=seed;do{seed=G.randomSeed();}while(seed===old);round=null;invalid=false;try{history.replaceState(null,'',G.buildLink(location.href,seed,lang));}catch(_){}show('intro');}
  function intro(){
    const hero=el('section','hero');hero.append(heading(tr('title')),el('p','',tr('subtitle')));root.append(hero);
    const panel=el('section','rush-intro'),art=el('div','rush-art');art.setAttribute('aria-hidden','true');
    for(const glyph of ['⚡','🍕','😂','🎸','🐱','🚀'])art.append(el('span','rush-sticker',glyph));
    const copy=el('div','rush-intro-copy');copy.append(el('h2','',tr('intro')),el('p','',tr('rule1')),el('p','',tr('rule2')));if(invalid)copy.append(el('p','duel-notice',tr('invalid')));copy.append(btn(tr('start')+' →','button primary',start));panel.append(art,copy);root.append(panel);
  }
  function updateClock(now){
    const ms=G.remaining(round,now),seconds=(Math.ceil(ms/100)/10).toFixed(1),clock=$('rush-clock');
    if(clock){clock.textContent=new Intl.NumberFormat(lang,{minimumFractionDigits:1,maximumFractionDigits:1}).format(Number(seconds));$('rush-bar').style.width=(ms/G.duration*100)+'%';$('rush-timer').dataset.urgent=String(ms<=5000);}
  }
  function tick(){if(screen!=='play')return;const now=performance.now();if(G.expire(round,now)){show('result');return;}updateClock(now);frame=requestAnimationFrame(tick);}
  function pick(id,question){if(screen!=='play'||round.question!==question)return;const now=performance.now(),correct=G.answer(round,id,now);if(correct!==null)feedback=correct;if(round.finished){show('result');return;}if(correct!==null){paintQuestion(true);updateClock(now);}}
  function paintQuestion(focus=false){
    const raw=round.question,q=G.localize(raw,lang),clue=$('rush-clue'),options=$('rush-options'),status=$('rush-feedback');
    clue.textContent=q.text;$('rush-score').textContent=String(round.hits);status.textContent=feedback===null?tr('ready'):feedback?tr('correct')+' · +1':tr('wrong')+' · −2 s';status.dataset.feedback=feedback===null?'neutral':feedback?'correct':'wrong';
    options.replaceChildren();q.options.forEach(o=>{const b=btn(o.emoji,'rush-option',()=>pick(o.id,raw));b.setAttribute('aria-label',o.label);b.addEventListener('keydown',e=>{if(e.repeat&&(e.key===' '||e.key==='Enter'))e.preventDefault();});options.append(b);});
    if(focus)clue.focus({preventScroll:true});
  }
  function play(){
    const section=el('section','rush-game'),hud=el('div','rush-hud'),timer=el('div','rush-timer');timer.id='rush-timer';const clock=el('strong','rush-clock');clock.id='rush-clock';clock.setAttribute('role','timer');const track=el('div','rush-time-track'),bar=el('span');bar.id='rush-bar';track.setAttribute('aria-hidden','true');track.append(bar);timer.append(el('span','rush-label',tr('time')),clock,track);
    const score=el('div','rush-score-box'),num=el('strong','rush-score');num.id='rush-score';score.append(el('span','rush-label',tr('score')),num);hud.append(timer,score);section.append(hud);
    const board=el('div','rush-board'),clue=heading('');clue.id='rush-clue';clue.setAttribute('aria-live','off');board.append(clue);const options=el('div','rush-options');options.id='rush-options';options.setAttribute('role','group');options.setAttribute('aria-labelledby','rush-clue');board.append(options);const status=el('p','rush-feedback');status.id='rush-feedback';status.setAttribute('role','status');section.append(board,status);root.append(section);paintQuestion();updateClock(performance.now());
  }
  function dialog(value){$('dialog-title').textContent=SocialShare.labels[lang].copy;$('share-value').value=value;$('close-dialog').textContent=tr('close');$('share-dialog').showModal();$('share-value').focus();$('share-value').select();}
  const fallback=()=>({copied:()=>notify(SocialShare.labels[lang].copied),manual:dialog});
  const link=()=>G.buildLink(location.href,seed,lang),filename=()=>`emoji-rush-${seed}.png`;
  function share(r){return SocialShare.share({title:tr('title'),text:tr('shareText',{score:r.hits}),url:SocialShare.online()?link():'',card:()=>resultCanvas(r),filename:filename()},fallback());}
  async function save(r){try{await SocialShare.save(()=>resultCanvas(r),filename());}catch(_){notify(tr('imageError'));}}
  function result(){
    const r=G.result(round),section=el('section','rush-result'),hero=el('div','rush-result-art');hero.append(heading(tr('done')),el('div','rush-total',String(r.hits)),el('p','rush-result-label',tr('hits')));if(r.hits>0&&!r.misses)hero.append(el('p','rush-perfect',tr('perfect')));section.append(hero);
    const stats=el('div','rush-stats');for(const [label,value] of [[tr('misses'),r.misses],[tr('accuracy'),r.accuracy===null?'—':r.accuracy+'%']]){const s=el('div','rush-stat');s.append(el('span','',label),el('strong','',String(value)));stats.append(s);}section.append(stats);
    const actions=el('div','actions');actions.append(btn(SocialShare.labels[lang].share+' ↗','button primary',()=>share(r)));if(SocialShare.online())actions.append(btn(tr('copy'),'button secondary',()=>SocialShare.copy(link(),fallback())));actions.append(btn(tr('download'),'button secondary',()=>save(r)),btn(tr('fresh'),'button secondary',fresh));section.append(actions,btn(tr('again'),'rush-replay',start));
    if(round.history.length){const review=el('section','rush-review');review.append(el('h2','',tr('answered')));for(const entry of round.history){const q=G.localize(entry.question,lang),expected=q.options.find(o=>o.id===q.id),chosen=q.options.find(o=>o.id===entry.id),row=el('div','rush-review-row');const mark=el('span','rush-mark',entry.correct?'✓':'×');mark.dataset.correct=String(entry.correct);mark.setAttribute('aria-label',tr(entry.correct?'correct':'wrong'));const text=el('div','rush-review-text');text.append(el('strong','',q.text));text.append(el('p','',`${tr('expected')}: ${expected.emoji} ${expected.label}`));if(!entry.correct)text.append(el('p','',`${tr('chosen')}: ${chosen.emoji} ${chosen.label}`));row.append(mark,text);review.append(row);}section.append(review);}root.append(section);
  }
  function resultCanvas(r){
    const canvas=document.createElement('canvas');canvas.width=canvas.height=1080;const c=canvas.getContext('2d');if(!c)throw Error('Canvas');const ink='#24124a';c.textBaseline='top';
    function panel(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h);c.strokeStyle=ink;c.lineWidth=4;c.strokeRect(x,y,w,h);}
    function text(s,x,y,width,size,weight=850){c.fillStyle=ink;for(;size>18;size-=2){c.font=`${weight} ${size}px system-ui`;if(c.measureText(s).width<=width)break;}c.fillText(s,x,y);}
    c.fillStyle='#f9edff';c.fillRect(0,0,1080,1080);text('GameBites',44,40,990,40,900);panel(44,112,992,488,'#ffd448');text(tr('title'),76,140,930,54);text(String(r.hits),76,220,900,224,900);text(tr('hits'),76,480,930,48);panel(44,624,486,190,'#ffb0d0');panel(550,624,486,190,'#bce7ff');text(tr('misses'),66,648,440,36);text(String(r.misses),66,704,440,70);text(tr('accuracy'),572,648,440,36);text(r.accuracy===null?'—':r.accuracy+'%',572,704,440,70);text(tr('intro'),44,866,992,40);text(tr('done'),44,930,992,36,650);return canvas;
  }
  function render(focus=false){document.documentElement.lang=lang;document.title=tr('title')+' · GameBites';$('brand').href='index.html?lang='+lang;$('brand').setAttribute('aria-label',tr('allGames'));$('languages').setAttribute('aria-label',tr('language'));for(const b of $('languages').querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.lang===lang));root.replaceChildren();({intro,play,result})[screen]();root.setAttribute('aria-labelledby',screen==='play'?'rush-clue':'screen-title');if(focus){$(screen==='play'?'rush-clue':'screen-title')?.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}}
  $('languages').addEventListener('click',e=>{const next=e.target.closest('button')?.dataset.lang;if(!C.languages.includes(next)||next===lang)return;lang=next;try{const u=new URL(location.href);u.searchParams.set('lang',lang);history.replaceState(null,'',u.href);}catch(_){}if(screen==='play'&&G.expire(round,performance.now()))show('result');else render();});
  document.addEventListener('visibilitychange',()=>{if(screen==='play'&&G.expire(round,performance.now()))show('result');});$('close-dialog').addEventListener('click',()=>$('share-dialog').close());render();
})();
