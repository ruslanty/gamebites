/* Pure island game. The same seed generates the same seven events in all locales. */
(function(root){
  'use strict';
  const C=typeof module==='object'&&module.exports?require('./survival-content.js'):root.SurvivalContent;
  const G=typeof module==='object'&&module.exports?require('./game.js'):root.ChatGame;
  const version=1,days=7,limits={health:6,water:6,food:6,signal:3};
  const keys=Object.keys(limits),clamp=(key,value)=>Math.min(limits[key],Math.max(0,value));
  const initial=()=>({day:0,health:3,water:2,food:2,signal:0,gear:[],ending:null});
  const pick=(arr,r)=>arr[Math.floor(r()*arr.length)];
  function generate(seed){
    seed=G.normalizeSeed(seed);if(!seed)throw new TypeError('Invalid seed');const random=G.rng(seed);
    const selected=['supply','signal'].flatMap(kind=>G.shuffle(C.families.filter(f=>f.kind===kind),random).slice(0,3));
    return [...G.shuffle(selected,random),C.families.find(f=>f.kind==='final')].map(f=>({id:f.id,scene:Math.floor(random()*f.scenes.length),params:Object.fromEntries(Object.entries(f.params).map(([k,v])=>[k,pick(v,random)])),options:G.shuffle(f.actions.map(a=>a.id),random)}));
  }
  function family(q){const f=C.families.find(f=>f.id===q.id);if(!f)throw new TypeError('Invalid scene');return f;}
  function localize(q,lang){if(!C.languages.includes(lang))throw new TypeError('Invalid language');const f=family(q);return {id:q.id,title:f.title[lang],text:f.scenes[q.scene][lang],options:q.options.map(id=>{const a=f.actions.find(a=>a.id===id);return {id,title:a.title[lang],after:a.after[lang]};})};}
  function actionFor(q,id){if(!q.options.includes(id))throw new TypeError('Invalid action');return family(q).actions.find(a=>a.id===id);}
  function advance(state,q,id){
    if(state.ending||state.day>=days||!q)throw new TypeError('Round finished');
    const a=actionFor(q,id),next={...state,gear:[...state.gear],day:state.day+1},effects={};
    for(const [k,v] of Object.entries(a.effects))effects[k]=typeof v==='string'?Number(G.format(v,q.params)):v;
    const bonus=a.bonus&&state.gear.includes(a.bonus.item)?a.bonus:null;
    if(bonus)for(const [k,v] of Object.entries(bonus.effects))effects[k]=(effects[k]||0)+v;
    let extraMissing=0;
    for(const key of keys){const value=next[key]+(effects[key]||0);if((key==='water'||key==='food')&&value<0)extraMissing-=value;next[key]=clamp(key,value);}
    const found=a.item&&!next.gear.includes(a.item)?a.item:null;if(found)next.gear.push(found);
    // Daily upkeep. Missing water and food each cost one health point.
    let missing=extraMissing;for(const k of ['water','food']){if(next[k]===0)missing++;else next[k]--;}
    next.health=clamp('health',next.health-missing);
    if(next.health===0)next.ending='lost';else if(next.day===days)next.ending=next.signal>=limits.signal?'rescued':'stranded';
    return {next,found,bonus:bonus?.item||null,delta:Object.fromEntries(keys.map(k=>[k,next[k]-state[k]])),effects,missing};
  }
  function parseLink(url,fallback='en'){
    const u=new URL(url),p=u.searchParams,lang=C.languages.includes(p.get('lang'))?p.get('lang'):C.languages.includes(fallback)?fallback:'en';
    const has=p.has('v')||p.has('seed'),seed=G.normalizeSeed(p.get('seed'));
    const invalid=has&&(p.get('v')!==String(version)||!seed||p.getAll('seed').length!==1||p.getAll('v').length!==1);
    return {lang,seed:invalid?null:seed,invalid};
  }
  function buildLink(url,seed,lang){if(!G.normalizeSeed(seed)||!C.languages.includes(lang))throw new TypeError('Invalid link');const u=new URL(url);u.search='';u.hash='';u.searchParams.set('v',String(version));u.searchParams.set('seed',G.normalizeSeed(seed));u.searchParams.set('lang',lang);return u.href;}
  const api={version,days,limits,keys,initial,generate,localize,advance,parseLink,buildLink,randomSeed:G.randomSeed};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.SurvivalGame=api;
})(typeof globalThis!=='undefined'?globalThis:this);
