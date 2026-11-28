/* Seeded, locale-independent question stream and a monotonic 15-second round. */
(function(root){
  'use strict';
  const C=typeof module==='object'&&module.exports?require('./emoji-content.js'):root.EmojiContent;
  const G=typeof module==='object'&&module.exports?require('./game.js'):root.ChatGame;
  const duration=15000, penalty=2000, version=1, validLang=l=>C.languages.includes(l);
  function stream(seed){
    seed=G.normalizeSeed(seed);if(!seed)throw new TypeError('Invalid seed');
    const random=G.rng(seed),pick=a=>a[Math.floor(random()*a.length)];
    let deck=[],last=null;
    return function next(){
      if(!deck.length){deck=G.shuffle(C.items,random);if(deck[0].id===last)[deck[0],deck[1]]=[deck[1],deck[0]];}
      const target=deck.shift();last=target.id;
      const related=G.shuffle(C.items.filter(x=>x.group===target.group&&x.id!==target.id),random).slice(0,3);
      const extra=G.shuffle(C.items.filter(x=>x.group!==target.group),random).slice(0,5-related.length);
      const clue=target.clues.indexOf(pick(target.clues)),n=target.id==='alarm'?pick([6,7,8,9]):pick([3,4,5,6,7,8,9,10,12]);
      return {id:target.id,clue,params:{n},options:G.shuffle([target,...related,...extra],random).map(x=>x.id)};
    };
  }
  const byId=Object.fromEntries(C.items.map(x=>[x.id,x]));
  function localize(q,lang){
    if(!validLang(lang))throw new TypeError('Invalid language');
    const target=byId[q.id];return {id:q.id,text:G.format(target.clues[q.clue][lang],q.params),options:q.options.map(id=>({id,emoji:byId[id].emoji,label:byId[id].label[lang]}))};
  }
  function createRound(seed,now){
    if(!Number.isFinite(now))throw new TypeError('Invalid clock');
    const next=stream(seed);return {deadline:now+duration,question:next(),next,hits:0,misses:0,history:[],finished:false};
  }
  function remaining(s,now){return Math.max(0,s.deadline-now);}
  function expire(s,now){if(remaining(s,now)===0)s.finished=true;return s.finished;}
  function answer(s,id,now){
    if(s.finished||expire(s,now)||!s.question.options.includes(id))return null;
    const question=s.question,correct=id===question.id;
    if(correct)s.hits++;else{s.misses++;s.deadline-=penalty;}
    s.history.push({question,id,correct});
    if(!expire(s,now))s.question=s.next();
    return correct;
  }
  function result(s){const total=s.hits+s.misses;return {hits:s.hits,misses:s.misses,accuracy:total?Math.round(100*s.hits/total):null};}
  function parseLink(url,fallback='en'){
    const p=new URL(url).searchParams,lang=validLang(p.get('lang'))?p.get('lang'):validLang(fallback)?fallback:'en',seed=G.normalizeSeed(p.get('seed'));
    const has=p.has('seed')||p.has('v');if(!has)return {lang,seed:null,invalid:false};
    return p.get('v')===String(version)&&seed&&p.getAll('seed').length===1&&p.getAll('v').length===1?{lang,seed,invalid:false}:{lang,seed:null,invalid:true};
  }
  function buildLink(url,seed,lang){if(!G.normalizeSeed(seed)||!validLang(lang))throw new TypeError('Invalid link state');const u=new URL(url);u.search='';u.hash='';u.searchParams.set('v',String(version));u.searchParams.set('seed',G.normalizeSeed(seed));u.searchParams.set('lang',lang);return u.href;}
  const api={duration,penalty,stream,localize,createRound,remaining,expire,answer,result,parseLink,buildLink,randomSeed:G.randomSeed};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.EmojiGame=api;
})(globalThis);
