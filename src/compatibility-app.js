(function(){
  'use strict';
  const G=CompatibilityGame,C=CompatibilityContent,$=id=>document.getElementById(id),root=$('game');
  const incoming=G.parseLink(location.href,(navigator.language||'en').split('-')[0]);
  const state={lang:incoming.lang,seed:incoming.seed||G.randomSeed(),a:incoming.a,b:incoming.b||[],screen:incoming.b?'result':'intro',choices:[],step:0,invalid:incoming.invalid};
  let round=G.generate(state.seed),toastTimer;
  const tr=(k,params={})=>ChatGame.format(C.ui[k][state.lang],params),cat=k=>C.categories[k][state.lang];
  const online=SocialShare.online;
  function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
  function heading(text){const h=el('h1','',text);h.id='screen-title';h.tabIndex=-1;return h;}
  function btn(text,cls,fn){const b=el('button',cls,text);b.type='button';b.addEventListener('click',fn);return b;}
  function notify(text){const n=$('toast');clearTimeout(toastTimer);n.textContent=text;n.hidden=false;toastTimer=setTimeout(()=>n.hidden=true,3500);}
  function show(screen){state.screen=screen;render(true);}
  function start(){state.step=0;state.choices=[];show('question');}
  function cleanURL(){try{const u=new URL(location.href);u.search='?lang='+state.lang;u.hash='';history.replaceState(null,'',u.href);}catch(_){} }
  function fresh(){const old=state.seed;do{state.seed=G.randomSeed();}while(state.seed===old);round=G.generate(state.seed);Object.assign(state,{a:null,b:[],choices:[],step:0,invalid:false});cleanURL();show('intro');}
  function intro(){
    const hero=el('section','hero');hero.append(heading(tr('title')),el('p','',tr('subtitle')));root.append(hero);
    const panel=el('section','compat-intro');const art=el('div','compat-art');art.setAttribute('aria-hidden','true');
    for(const [letter,value] of [['A',1],['B',3]]){const tile=el('div','compat-ticket');tile.append(el('strong','',letter));const track=el('div','compat-ticket-track');for(let i=0;i<5;i++)track.append(el('span',i===value?'on':''));tile.append(track);art.append(tile);}
    const copy=el('div','compat-intro-copy');copy.append(el('h2','',tr(state.a?'invited':'intro')),el('p','',tr(state.a?'invitedDesc':'introDesc')));if(state.invalid)copy.append(el('p','duel-notice',tr('invalid')));copy.append(btn(tr('start')+' →','button primary',start));panel.append(art,copy);root.append(panel);
  }
  function question(){
    const q=G.localize(round[state.step],state.lang),panel=el('section','compat-question');
    const top=el('div','question-top');top.append(el('span','',cat(q.category)),el('span','',`${state.step+1} / ${G.roundLength}`));const progress=el('div','progress');progress.setAttribute('role','progressbar');progress.setAttribute('aria-label',tr('question'));progress.setAttribute('aria-valuemin','0');progress.setAttribute('aria-valuemax',String(G.roundLength));progress.setAttribute('aria-valuenow',String(state.step));for(let i=0;i<G.roundLength;i++)progress.append(el('span',i<state.step?'done':i===state.step?'current':''));panel.append(top,progress,heading(q.context));
    const sides=el('div','compat-sides');q.sides.forEach((text,i)=>{const n=el('div','compat-side');n.dataset.side=i===0?'a':'b';n.append(el('span','compat-letter',i===0?'A':'B'),el('strong','',text));sides.append(n);});panel.append(sides);
    const prompt=el('h2','compat-choose',tr('choose'));prompt.id='compat-choose';panel.append(prompt);
    const scale=el('div','compat-scale');scale.setAttribute('role','group');scale.setAttribute('aria-labelledby',prompt.id);
    for(let i=0;i<5;i++){const b=btn(tr('scale'+i),'compat-pick',()=>{state.choices[state.step]=i;state.choices.length=state.step+1;if(state.step+1===G.roundLength){if(state.a){state.b=[...state.choices];show('result');}else show('ready');}else{state.step++;show('question');}});b.dataset.value=String(i);b.setAttribute('aria-pressed',String(state.choices[state.step]===i));scale.append(b);}panel.append(scale);
    const bottom=el('div','question-bottom');bottom.append(btn(tr('back'),'back',()=>{if(state.step>0){state.step--;show('question');}else show('intro');}),el('span','round-hint',tr(state.a?'player2':'player1')));panel.append(bottom);root.append(panel);
  }
  function dialog(value){$('dialog-title').textContent=tr('manual');$('share-value').value=value;$('close-dialog').textContent=tr('close');$('share-dialog').showModal();$('share-value').focus();$('share-value').select();}
  const fallback=()=>({copied:()=>notify(tr('copied')),manual:dialog});
  function invitation(){return G.buildLink(location.href,state.seed,state.lang,state.choices);}
  function comparison(){return G.buildLink(location.href,state.seed,state.lang,state.a,state.b);}
  function ready(){
    const section=el('section','compat-result'),hero=el('div','compat-ready');hero.append(heading(tr('ready')),el('p','',tr('readyDesc')));section.append(hero);
    const actions=el('div','actions');if(online())actions.append(btn(tr('invite')+' ↗','button primary',()=>{const url=invitation();return SocialShare.share({title:tr('title'),text:tr('inviteText'),url,fallbackText:url},fallback());}),btn(tr('copyInvite'),'button secondary',()=>SocialShare.copy(invitation(),fallback())));
    actions.append(btn(tr('local'),online()?'button secondary':'button primary',()=>{state.a=[...state.choices];state.b=[];state.choices=[];state.step=0;show('intro');}),btn(tr('fresh'),'button secondary',fresh));section.append(actions);if(online())section.append(el('p','friend-note',tr('privacy')));root.append(section);
  }
  const tier=p=>p>=75?'high':p>=50?'mid':'low';
  const filename=()=>`compatibility-${state.seed}.png`;
  function shareResult(r){return SocialShare.share({title:tr('title'),text:tr('shareText',{n:r.percent}),url:online()?G.buildLink(location.href,state.seed,state.lang):'',card:()=>resultCanvas(r),filename:filename()},fallback());}
  function answerRow(q,value,label){const row=el('div','compat-answer'),name=el('span','compat-player',label),track=el('div','compat-answer-track');for(let i=0;i<5;i++)track.append(el('span',i===value?'on':''));track.setAttribute('aria-hidden','true');row.append(name,track,el('strong','compat-selection',tr('scale'+value)));return row;}
  function result(){
    const r=G.compare(round,state.a,state.b),section=el('section','compat-result'),hero=el('div','compat-result-art');hero.dataset.tier=tier(r.percent);hero.append(el('div','compat-percent',`${r.percent}%`),heading(tr(tier(r.percent))),el('p','compat-score-label',tr('similarity')),el('p','',tr('exact',{n:r.exact})));section.append(hero);
    const categories=el('div','compat-categories');for(const key of G.keys){const item=el('div','compat-category');item.append(el('strong','',cat(key)),el('span','',`${Math.round(r.categories[key]*100/8)}%`));const bar=el('div','compat-meter');for(let i=0;i<8;i++)bar.append(el('span',i<r.categories[key]?'on':''));bar.setAttribute('aria-hidden','true');item.append(bar);categories.append(item);}section.append(el('h2','compat-subtitle',tr('breakdown')),categories,el('p','compat-score-note',tr('scoreDesc')));
    const actions=el('div','actions');actions.append(btn(SocialShare.labels[state.lang].share+' ↗','button primary',()=>shareResult(r)));if(online())actions.append(btn(tr('sendResult'),'button secondary',()=>{const url=comparison();return SocialShare.share({title:tr('title'),text:tr('shareText',{n:r.percent}),url,fallbackText:url},fallback());}),btn(tr('copyResult'),'button secondary',()=>SocialShare.copy(comparison(),fallback())));actions.append(btn(tr('download'),'button secondary',()=>saveImage(r)),btn(tr('fresh'),'button secondary',fresh));section.append(actions);if(online())section.append(el('p','friend-note',tr('privacy')));
    const review=el('section','compat-review');review.append(el('h2','compat-subtitle',tr('review')));round.forEach((raw,i)=>{const q=G.localize(raw,state.lang),item=el('article','compat-review-item');item.append(el('h3','',`${i+1}. ${q.context}`));const ends=el('div','compat-review-ends');ends.append(el('span','',`A · ${q.sides[0]}`),el('span','',`B · ${q.sides[1]}`));item.append(ends,answerRow(q,state.a[i],tr('player1')),answerRow(q,state.b[i],tr('player2')));review.append(item);});section.append(review);root.append(section);
  }
  function resultCanvas(r){
    const canvas=document.createElement('canvas');canvas.width=canvas.height=1080;const c=canvas.getContext('2d');if(!c)throw Error('Canvas');c.textBaseline='top';
    const ink='#24124a';c.fillStyle='#f9edff';c.fillRect(0,0,1080,1080);c.strokeStyle=ink;c.lineWidth=4;
    function panel(x,y,w,h,fill){c.fillStyle=fill;c.fillRect(x,y,w,h);c.strokeRect(x,y,w,h);}
    function text(s,x,y,width,size,weight=800,maxLines=2){let lines;for(;size>=18;size-=2){c.font=`${weight} ${size}px system-ui`;lines=[];let row='';for(const word of s.split(/\s+/)){const next=row?row+' '+word:word;if(row&&c.measureText(next).width>width){lines.push(row);row=word;}else row=next;}if(row)lines.push(row);if(lines.length<=maxLines&&lines.every(l=>c.measureText(l).width<=width))break;}c.fillStyle=ink;lines.forEach((l,i)=>c.fillText(l,x,y+i*(size+8)));return y+lines.length*(size+8);}
    text('GameBites',44,42,980,38,900,1);panel(44,112,992,428,{high:'#c9f28f',mid:'#d5c3ff',low:'#ffb0d0'}[tier(r.percent)]);text(tr('title'),76,144,930,42,850,2);text(`${r.percent}%`,76,250,930,135,900,1);text(tr('similarity'),76,423,930,43,850,2);
    G.keys.forEach((key,i)=>{const x=44+(i%2)*506,y=566+Math.floor(i/2)*160;panel(x,y,486,138,'#fff');text(cat(key),x+17,y+13,450,30,750,1);text(`${Math.round(r.categories[key]*100/8)}%`,x+17,y+52,450,54,900,1);for(let j=0;j<8;j++){c.fillStyle=j<r.categories[key]?'#d5c3ff':'#f3ebfa';c.fillRect(x+18+j*56,y+113,51,12);}});text(tr('exact',{n:r.exact}),44,912,992,34,750,2);return canvas;
  }
  async function saveImage(r){try{await SocialShare.save(()=>resultCanvas(r),filename());}catch(_){notify(tr('imageError'));}}
  function render(focus=false){document.documentElement.lang=state.lang;document.title=tr('title')+' · GameBites';$('brand').href='index.html?lang='+state.lang;$('brand').setAttribute('aria-label',tr('allGames'));$('languages').setAttribute('aria-label',tr('language'));for(const b of $('languages').querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.lang===state.lang));root.replaceChildren();({intro,question,ready,result})[state.screen]();if(focus){$('screen-title')?.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}}
  $('languages').addEventListener('click',e=>{const l=e.target.closest('button')?.dataset.lang;if(!C.languages.includes(l)||l===state.lang)return;state.lang=l;try{const u=new URL(location.href);u.searchParams.set('lang',l);history.replaceState(null,'',u.href);}catch(_){}render();});$('close-dialog').addEventListener('click',()=>$('share-dialog').close());render();
})();
