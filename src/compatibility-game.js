/* Eight questions, two per category. The five answer positions are semantic IDs. */
(function(root){
  'use strict';
  const C=typeof module==='object'&&module.exports?require('./compatibility-content.js'):root.CompatibilityContent;
  const G=typeof module==='object'&&module.exports?require('./game.js'):root.ChatGame;
  const version=1,roundLength=8,keys=Object.keys(C.categories),validLang=l=>C.languages.includes(l);
  const validAnswers=a=>Array.isArray(a)&&a.length===roundLength&&Array.from(a).every(x=>Number.isInteger(x)&&x>=0&&x<=4);
  function generate(seed){
    seed=G.normalizeSeed(seed);if(!seed)throw new TypeError('Invalid seed');
    const random=G.rng(seed),pick=a=>Math.floor(random()*a.length);
    const questions=keys.flatMap(category=>G.shuffle(C.families.filter(f=>f.category===category),random).slice(0,2).map(f=>({id:f.id,category,context:pick(f.contexts),variants:f.sides.map(pick),flip:random()<.5})));
    return G.shuffle(questions,random);
  }
  function localize(q,lang){
    if(!validLang(lang))throw new TypeError('Invalid language');
    const f=C.families.find(x=>x.id===q.id),sides=f.sides.map((s,i)=>s[q.variants[i]][lang]);
    return {id:q.id,category:q.category,context:f.contexts[q.context][lang],sides:q.flip?sides.reverse():sides};
  }
  function encode(a){if(!validAnswers(a))throw new TypeError('Invalid choices');return a.join('');}
  function decode(s){return typeof s==='string'&&/^[0-4]{8}$/.test(s)?Array.from(s,Number):null;}
  function compare(round,a,b){
    if(!validAnswers(a)||!validAnswers(b)||!Array.isArray(round)||round.length!==roundLength||!keys.every(k=>round.filter(q=>q.category===k).length===2))throw new TypeError('Invalid comparison');
    const categories=Object.fromEntries(keys.map(k=>[k,0]));let points=0,exact=0;
    const distances=a.map((x,i)=>{const d=Math.abs(x-b[i]);points+=4-d;categories[round[i].category]+=4-d;if(d===0)exact++;return d;});
    return {points,percent:Math.round(points*100/(4*roundLength)),exact,categories,distances};
  }
  function parseLink(url,fallback='en'){
    const u=new URL(url),p=u.searchParams,h=new URLSearchParams(u.hash.slice(1));
    const lang=validLang(p.get('lang'))?p.get('lang'):validLang(fallback)?fallback:'en';
    const seed=G.normalizeSeed(p.get('seed')),a=decode(h.get('a')),b=decode(h.get('b'));
    const has=p.has('v')||p.has('seed')||h.has('a')||h.has('b');
    if(!has)return {lang,seed:null,a:null,b:null,invalid:false};
    if(p.get('v')!==String(version)||p.getAll('v').length!==1||p.getAll('seed').length!==1||!seed||(h.has('a')&&!a)||(h.has('b')&&(!a||!b))||h.getAll('a').length>1||h.getAll('b').length>1)return {lang,seed:null,a:null,b:null,invalid:true};
    return {lang,seed,a,b,invalid:false};
  }
  function buildLink(url,seed,lang,a=null,b=null){
    if(!G.normalizeSeed(seed)||!validLang(lang)||(a!==null&&!validAnswers(a))||(b!==null&&(!validAnswers(a)||!validAnswers(b))))throw new TypeError('Invalid link state');
    const u=new URL(url);u.search='';u.hash='';u.searchParams.set('v',String(version));u.searchParams.set('seed',G.normalizeSeed(seed));u.searchParams.set('lang',lang);
    const h=new URLSearchParams();if(a!==null)h.set('a',encode(a));if(b!==null)h.set('b',encode(b));u.hash=h.toString();return u.href;
  }
  const api={version,roundLength,keys,generate,localize,encode,decode,compare,parseLink,buildLink,validAnswers,randomSeed:G.randomSeed};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.CompatibilityGame=api;
})(globalThis);
