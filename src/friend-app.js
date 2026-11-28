(function(){
  'use strict';
  const G=FriendGame, C=FriendContent, $=id=>document.getElementById(id), root=$('game');
  const incoming=G.parseLink(location.href,(navigator.language||'en').split('-')[0]);
  const state={lang:incoming.lang,seed:incoming.seed||G.randomSeed(),answers:incoming.answers||[],guesses:incoming.guesses||[],screen:incoming.guesses?'result':incoming.answers?'invite':'intro',mode:incoming.answers?'guess':'own',invalid:incoming.invalid,returned:!!incoming.guesses};
  let round=G.generate(state.seed),toastTimer;
  const tr=k=>C.ui[k][state.lang];
  const canShare=SocialShare.online;
  function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
  function heading(tag,text){const n=el(tag,'',text);if(tag==='h1'){n.id='screen-title';n.tabIndex=-1;}return n;}
  function button(text,cls,fn){const n=el('button',cls,text);n.type='button';n.addEventListener('click',fn);return n;}
  function notify(text){const n=$('toast');clearTimeout(toastTimer);n.textContent=text;n.hidden=false;toastTimer=setTimeout(()=>{n.hidden=true;},4000);}
  function setScreen(screen,focus=true){state.screen=screen;render(focus);}
  function start(mode,reset=true){state.mode=mode;state.step=0;if(reset)state[mode==='own'?'answers':'guesses']=[];setScreen('question');}
  function newChallenge(){
    const old=state.seed;do{state.seed=G.randomSeed();}while(state.seed===old);
    Object.assign(state,{answers:[],guesses:[],mode:'own',returned:false,invalid:false,step:0});round=G.generate(state.seed);
    try{const u=new URL(location.href);u.search='?lang='+state.lang;u.hash='';history.replaceState(null,'',u.href);}catch(_){}
    setScreen('intro');
  }
  function updateLanguageURL(){try{const u=new URL(location.href);u.searchParams.set('lang',state.lang);history.replaceState(null,'',u.href);}catch(_){} }
  function hero(title,subtitle){const h=el('section','hero');h.append(el('p','eyebrow',tr('tag')),heading('h1',title),el('p','',subtitle));return h;}
  function intro(){
    const panel=el('section','panel intro');
    const icons=el('div','avatars');icons.setAttribute('aria-hidden','true');for(const icon of ['💭','🤝','🎯'])icons.append(el('span','avatar',icon));
    const steps=el('ol','friend-steps');for(let i=1;i<=3;i++){const li=el('li');li.append(el('span','',String(i)),el('span','',tr('steps'+i)));steps.append(li);}
    panel.append(icons,steps,button(tr('create')+' →','button primary',()=>start('own')));
    if(state.invalid){const warning=el('p','friend-box',tr('invalid'));warning.setAttribute('role','alert');panel.prepend(warning);}
    root.append(hero(tr('title'),tr('subtitle')),panel);
  }
  function invite(){
    const panel=el('section','panel intro'),icons=el('div','avatars');icons.setAttribute('aria-hidden','true');icons.append(el('span','avatar','✉️'),el('span','avatar','🎯'));
    panel.append(icons,el('p','description',tr('inviteDesc')),button(tr('guess')+' →','button primary',()=>start('guess')),el('p','friend-note',tr('privateHint')));
    const links=el('div','text-actions');links.append(button(tr('newChallenge'),'',newChallenge));panel.append(links);
    root.append(hero(tr('inviteTitle'),tr('title')),panel);
  }
  function question(){
    const q=G.localize(round[state.step],state.lang),field=state.mode==='own'?'answers':'guesses';
    const panel=el('section','panel question-panel'),top=el('div','question-top');top.append(el('span','',tr(state.mode==='own'?'ownMode':'guessMode')),el('span','',`${state.step+1} / ${G.roundLength}`));
    const progress=el('div','progress');progress.setAttribute('role','progressbar');progress.setAttribute('aria-label',tr(state.mode==='own'?'ownMode':'guessMode'));progress.setAttribute('aria-valuemin','1');progress.setAttribute('aria-valuemax',String(G.roundLength));progress.setAttribute('aria-valuenow',String(state.step+1));
    for(let i=0;i<G.roundLength;i++)progress.append(el('span',i<state.step?'done':i===state.step?'current':''));
    const options=el('div','options');q.options.forEach((o,i)=>{
      const choice=button('','option',e=>{if(e.detail>1)return;state[field][state.step]=o.id;if(state.step===G.roundLength-1){setScreen(state.mode==='own'?'ready':'result');}else{state.step++;render(true);}});
      choice.setAttribute('aria-pressed',String(state[field][state.step]===o.id));const letter=el('span','letter',String.fromCharCode(65+i));letter.setAttribute('aria-hidden','true');choice.append(letter,el('span','answer',o.text));options.append(choice);
    });
    const bottom=el('div','question-bottom');bottom.append(button('← '+tr('back'),'back',()=>{if(state.step===0){setScreen(state.mode==='own'?'intro':'invite');}else{state.step--;render(true);}}),el('span','round-hint',tr(state.mode==='own'?'sameRound':'privateHint')));
    panel.append(top,progress,heading('h1',q.setup+' '+q.prompt),el('p','question-prompt',tr(state.mode==='own'?'ownPrompt':'guessPrompt')),options,bottom);root.append(panel);
  }
  function link(result=false){return G.buildLink(location.href,state.seed,state.lang,state.answers,result?state.guesses:null);}
  function manualCopy(text,title=tr('manual')){const d=$('share-dialog');$('dialog-title').textContent=title;$('share-value').value=text;$('close-dialog').textContent=tr('close');d.showModal();$('share-value').focus();$('share-value').select();}
  function fallback(result=false){const labels=SocialShare.labels[state.lang];return {copied:()=>notify(result?labels.copied:tr('copied')),manual:text=>manualCopy(text,result?labels.copy:tr('manual'))};}
  function copyLink(result){if(!canShare()){notify(tr('localShare'));return;}return SocialShare.copy(link(result),fallback());}
  function filename(total){return `friend-challenge-${total}-${state.seed}.png`;}
  function share(result){
    if(!result&&!canShare()){notify(tr('localShare'));return;}
    const url=canShare()?link(result):'',total=result?G.score(state.answers,state.guesses).total:0;
    const text=result?`${tr('resultLabel')}: ${total}/${G.roundLength}`:tr('title');
    const data={title:tr('title'),text,url};
    if(result)Object.assign(data,{card:()=>resultCanvas(total,tier(total)),filename:filename(total)});
    else data.fallbackText=url;
    return SocialShare.share(data,fallback(result));
  }
  function ready(){
    const panel=el('section','panel result-panel'),art=el('div','result-art friend-result');const icon=el('span','result-icon','✉️');icon.setAttribute('aria-hidden','true');art.append(icon,heading('h1',tr('ready')),el('p','result-line',tr('readyDesc')));panel.append(art);
    const actions=el('div','actions');
    if(canShare())actions.append(button(tr('send')+' ↗','button primary',()=>share(false)),button(tr('copy'),'button secondary',()=>copyLink(false)));
    actions.append(button(tr('localTest'),canShare()?'button secondary':'button primary',()=>{state.mode='guess';state.guesses=[];state.returned=false;setScreen('invite');}));
    const links=el('div','text-actions');links.append(button(tr('edit'),'',()=>{state.mode='own';state.step=6;setScreen('question');}),button(tr('newChallenge'),'',newChallenge));
    panel.append(actions,el('p','friend-note',tr(canShare()?'privacy':'localNote')),links);root.append(panel);
  }
  function tier(total){return total<=2?'low':total<=4?'mid':'high';}
  function result(){
    const r=G.score(state.answers,state.guesses),level=tier(r.total),panel=el('section','panel result-panel'),art=el('div','result-art friend-result');art.dataset.tier=level;
    const icon=el('span','result-icon',level==='high'?'🎯':level==='mid'?'🤝':'🫢');icon.setAttribute('aria-hidden','true');
    art.append(el('p','eyebrow',tr(state.returned?'returned':'resultLabel')),icon,el('div','friend-score',`${r.total} / ${G.roundLength}`),heading('h1',tr(level+'Title')),el('p','result-line',tr(level+'Desc')));panel.append(art);
    const actions=el('div','actions');actions.append(button((canShare()&&!state.returned?tr('sendResult'):SocialShare.labels[state.lang].share)+' ↗','button primary',()=>share(true)));if(canShare())actions.append(button(tr('copy'),'button secondary',()=>copyLink(true)));actions.append(button(tr('download'),'button secondary',()=>saveImage(r.total,level)),button(tr('newChallenge'),'button secondary',newChallenge));panel.append(actions);
    if(canShare())panel.append(el('p','friend-note',tr('privacy')));
    const review=el('section','friend-review');review.append(heading('h2',tr('review')));
    round.forEach((raw,i)=>{const q=G.localize(raw,state.lang),item=el('article','review-item');item.dataset.match=String(r.matches[i]);const title=el('h3','review-head'),mark=el('span','review-mark',r.matches[i]?'✓':'×');mark.setAttribute('aria-label',tr(r.matches[i]?'same':'different'));title.append(mark,el('span','',`${i+1}. ${q.setup} ${q.prompt}`));item.append(title);
      for(const [label,id] of [['actual',state.answers[i]],['prediction',state.guesses[i]]]){const p=el('p','review-answer');p.append(el('strong','',tr(label)+': '),document.createTextNode(q.options.find(o=>o.id===id).text));item.append(p);}review.append(item);
    });panel.append(review);root.append(panel);
  }
  function resultCanvas(total,level){
    const canvas=document.createElement('canvas');canvas.width=canvas.height=1080;const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Canvas');
      ctx.fillStyle='#f9edff';ctx.fillRect(0,0,1080,1080);ctx.fillStyle={low:'#ffb0d0',mid:'#bce7ff',high:'#c9f28f'}[level];ctx.fillRect(48,48,984,984);ctx.strokeStyle='#24124a';ctx.lineWidth=4;ctx.strokeRect(48,48,984,984);ctx.fillStyle='#24124a';ctx.textAlign='center';ctx.textBaseline='top';
      function wrapped(text,y,font,width,line){ctx.font=font;let row='';for(const w of text.split(/\s+/)){const next=row?row+' '+w:w;if(row&&ctx.measureText(next).width>width){ctx.fillText(row,540,y);y+=line;row=w;}else row=next;}if(row){ctx.fillText(row,540,y);y+=line;}return y;}
      wrapped(tr('resultLabel').toUpperCase(),110,'700 30px system-ui',860,42);wrapped(`${total} / ${G.roundLength}`,215,'900 155px system-ui',900,170);let y=wrapped(tr(level+'Title'),420,'900 72px system-ui',860,85);wrapped(tr(level+'Desc'),y+35,'500 38px system-ui',810,53);wrapped(tr('title'),780,'600 32px system-ui',810,44);wrapped('GameBites',940,'700 35px system-ui',900,44);
    return canvas;
  }
  async function saveImage(total,level){try{await SocialShare.save(()=>resultCanvas(total,level),filename(total));}catch(_){notify(tr('imageError'));}}
  function render(focus=false){
    document.documentElement.lang=state.lang;document.title=tr('title')+' · GameBites';$('brand').href='index.html?lang='+state.lang;$('brand').setAttribute('aria-label',{en:'All games',lv:'Visas spēles',ru:'Все игры'}[state.lang]);$('languages').setAttribute('aria-label',tr('language'));
    for(const b of $('languages').querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.lang===state.lang));root.replaceChildren();({intro,invite,question,ready,result})[state.screen]();
    if(focus){$('screen-title')?.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});}
  }
  $('languages').addEventListener('click',e=>{const lang=e.target.closest('button')?.dataset.lang;if(!C.languages.includes(lang)||lang===state.lang)return;state.lang=lang;updateLanguageURL();$('toast').hidden=true;render();});
  $('brand').addEventListener('click',e=>{if(document.documentElement.hasAttribute('data-standalone')){e.preventDefault();newChallenge();}});
  $('close-dialog').addEventListener('click',()=>$('share-dialog').close());render();
})();
