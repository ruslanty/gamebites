/* A separate game contract. v1 links include seed, seven owner choices and optionally seven guesses.
   Fragment data is public to anyone with the link; it is not an authentication mechanism. */
(function(root){
  'use strict';
  const C = typeof module==='object'&&module.exports ? require('./friend-content.js') : root.FriendContent;
  const G = typeof module==='object'&&module.exports ? require('./game.js') : root.ChatGame;
  const version=1, roundLength=7;
  const validLang=lang=>C.languages.includes(lang);
  const validAnswers=a=>Array.isArray(a)&&a.length===roundLength&&Array.from(a).every(x=>Number.isInteger(x)&&x>=0&&x<4);
  function generate(seed){
    seed=G.normalizeSeed(seed); if(!seed)throw new TypeError('Invalid seed');
    const random=G.rng(seed),pick=list=>Math.floor(random()*list.length);
    return G.shuffle(C.families,random).slice(0,roundLength).map(f=>({
      id:f.id, setup:pick(f.setups),prompt:pick(f.prompts),params:Object.fromEntries(Object.entries(f.params).map(([key,values])=>[key,values[pick(values)]])),
      options:G.shuffle(f.choices.map((variants,id)=>({id,variant:pick(variants)})),random)
    }));
  }
  function localize(q,lang){
    if(!validLang(lang))throw new TypeError('Invalid language');
    const f=C.families.find(x=>x.id===q.id), text=t=>G.format(t[lang],q.params);
    return {id:q.id,setup:text(f.setups[q.setup]),prompt:text(f.prompts[q.prompt]),options:q.options.map(o=>({id:o.id,text:text(f.choices[o.id][o.variant])}))};
  }
  function encode(a){
    if(!validAnswers(a))throw new TypeError('Invalid answers');
    return a.reduce((n,x)=>n*4+x,0).toString(36).padStart(3,'0');
  }
  function decode(value){
    if(typeof value!=='string'||!(/^[0-9a-z]{3}$/).test(value))return null;
    let n=parseInt(value,36); if(n>=4**roundLength)return null;
    const result=Array(roundLength);for(let i=roundLength-1;i>=0;i--){result[i]=n%4;n=Math.floor(n/4);}return result;
  }
  function score(a,g){
    if(!validAnswers(a)||!validAnswers(g))throw new TypeError('Invalid answers');
    const matches=a.map((x,i)=>x===g[i]);return {matches,total:matches.filter(Boolean).length};
  }
  function parseLink(url,fallback='en'){
    const u=new URL(url),p=u.searchParams,h=new URLSearchParams(u.hash.slice(1));
    const lang=validLang(p.get('lang'))?p.get('lang'):validLang(fallback)?fallback:'en';
    const seed=G.normalizeSeed(p.get('seed'));
    const a=decode(h.get('a')),g=decode(h.get('g'));
    const hasChallenge=h.has('a')||h.has('g')||p.has('v')||p.has('seed');
    if(!hasChallenge)return {lang,seed:null,answers:null,guesses:null,invalid:false};
    if(p.get('v')!==String(version)||!seed||!a||(h.has('g')&&!g)||h.getAll('a').length!==1||h.getAll('g').length>1) return {lang,seed:null,answers:null,guesses:null,invalid:true};
    return {lang,seed,answers:a,guesses:g,invalid:false};
  }
  function buildLink(url,seed,lang,answers,guesses=null){
    if(!G.normalizeSeed(seed)||!validLang(lang)||!validAnswers(answers)||(guesses!==null&&!validAnswers(guesses)))throw new TypeError('Invalid link state');
    const u=new URL(url);u.search='';u.searchParams.set('v',String(version));u.searchParams.set('seed',G.normalizeSeed(seed));u.searchParams.set('lang',lang);
    const h=new URLSearchParams({a:encode(answers)});if(guesses!==null)h.set('g',encode(guesses));u.hash=h.toString();return u.href;
  }
  const api={version,roundLength,generate,localize,encode,decode,score,parseLink,buildLink,validAnswers,randomSeed:G.randomSeed};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.FriendGame=api;
})(typeof globalThis!=='undefined'?globalThis:this);
