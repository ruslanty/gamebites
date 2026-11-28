/* Deterministic binary dilemmas. No locale-dependent randomness. */
(function(root){
  'use strict';
  const C=typeof module==='object'&&module.exports?require('./dilemma-content.js'):root.DilemmaContent;
  const G=typeof module==='object'&&module.exports?require('./game.js'):root.ChatGame;
  const version=1,roundLength=7,validLang=l=>C.languages.includes(l);
  const validAnswers=a=>Array.isArray(a)&&a.length===roundLength&&Array.from(a).every(x=>x===0||x===1);
  function generate(seed){
    seed=G.normalizeSeed(seed);if(!seed)throw new TypeError('Invalid seed');
    const random=G.rng(seed),pick=a=>Math.floor(random()*a.length);
    return G.shuffle(C.families,random).slice(0,roundLength).map(f=>({id:f.id,params:Object.fromEntries(Object.entries(f.params).map(([k,v])=>[k,v[pick(v)]])),options:G.shuffle(f.sides.map((s,id)=>({id,reward:pick(s.rewards),cost:pick(s.costs)})),random)}));
  }
  function localize(q,lang){
    if(!validLang(lang))throw new TypeError('Invalid language');
    const f=C.families.find(x=>x.id===q.id),text=t=>G.format(t[lang],q.params);
    return {id:q.id,context:text(f.context),options:q.options.map(o=>({id:o.id,reward:text(f.sides[o.id].rewards[o.reward]),cost:text(f.sides[o.id].costs[o.cost])}))};
  }
  function encode(a){if(!validAnswers(a))throw new TypeError('Invalid choices');return a.join('');}
  function decode(s){return typeof s==='string'&&/^[01]{7}$/.test(s)?Array.from(s,Number):null;}
  function compare(a,b){if(!validAnswers(a)||!validAnswers(b))throw new TypeError('Invalid choices');const matches=a.map((x,i)=>x===b[i]);return {matches,total:matches.filter(Boolean).length};}
  function parseLink(url,fallback='en'){
    const u=new URL(url),p=u.searchParams,h=new URLSearchParams(u.hash.slice(1));
    const lang=validLang(p.get('lang'))?p.get('lang'):validLang(fallback)?fallback:'en';
    const seed=G.normalizeSeed(p.get('seed')),a=decode(h.get('a')),b=decode(h.get('b'));
    const has=p.has('v')||p.has('seed')||h.has('a')||h.has('b');
    if(!has)return {lang,seed:null,a:null,b:null,invalid:false};
    if(p.get('v')!==String(version)||!seed||(h.has('a')&&!a)||(h.has('b')&&(!a||!b))||h.getAll('a').length>1||h.getAll('b').length>1)return {lang,seed:null,a:null,b:null,invalid:true};
    return {lang,seed,a,b,invalid:false};
  }
  function buildLink(url,seed,lang,a=null,b=null){
    if(!G.normalizeSeed(seed)||!validLang(lang)||(a!==null&&!validAnswers(a))||(b!==null&&(!validAnswers(a)||!validAnswers(b))))throw new TypeError('Invalid link state');
    const u=new URL(url);u.search='';u.hash='';u.searchParams.set('v',String(version));u.searchParams.set('seed',G.normalizeSeed(seed));u.searchParams.set('lang',lang);
    const h=new URLSearchParams();if(a!==null)h.set('a',encode(a));if(b!==null)h.set('b',encode(b));u.hash=h.toString();return u.href;
  }
  const api={version,roundLength,generate,localize,encode,decode,compare,parseLink,buildLink,validAnswers,randomSeed:G.randomSeed};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.DilemmaGame=api;
})(typeof globalThis!=='undefined'?globalThis:this);
