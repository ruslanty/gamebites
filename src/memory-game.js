/* Seeded memory challenges with progressive board sizes; game state is independent of UI and locale. */
(function(root){
  'use strict';
  const G=typeof module==='object'&&module.exports?require('./game.js'):root.ChatGame;
  const version=2,languages=['en','lv','ru'];
  const levels=[{side:4,count:4,duration:2000},{side:4,count:6,duration:2000},{side:5,count:8,duration:1800},{side:5,count:10,duration:1500},{side:6,count:12,duration:1500}];
  const total=levels.reduce((sum,level)=>sum+level.count,0);
  function generate(seed){
    seed=G.normalizeSeed(seed);if(!seed)throw new TypeError('Invalid seed');
    const random=G.rng(seed);
    return levels.map(({side,count})=>G.shuffle(Array.from({length:side*side},(_,i)=>i),random).slice(0,count).sort((a,b)=>a-b));
  }
  function createRound(seed){return {patterns:generate(seed),level:0,phase:'ready',deadline:null,selected:[],history:[]};}
  function begin(s,now){
    if(!Number.isFinite(now)||!['ready','feedback'].includes(s.phase))return false;
    s.level=s.history.length;if(s.level>=levels.length)return false;
    s.selected=[];s.phase='memorize';s.deadline=now+levels[s.level].duration;return true;
  }
  function conceal(s){if(s.phase!=='memorize')return false;s.phase='recall';s.deadline=null;return true;}
  function tick(s,now){return s.phase==='memorize'&&now>=s.deadline?conceal(s):false;}
  function toggle(s,index){
    if(s.phase!=='recall'||!Number.isInteger(index)||index<0||index>=levels[s.level].side**2)return false;
    const at=s.selected.indexOf(index);
    if(at>=0)s.selected.splice(at,1);else if(s.selected.length<levels[s.level].count)s.selected.push(index);else return false;
    return true;
  }
  function submit(s){
    if(s.phase!=='recall'||s.selected.length!==levels[s.level].count)return null;
    const pattern=s.patterns[s.level],selected=[...s.selected].sort((a,b)=>a-b),hits=selected.filter(i=>pattern.includes(i)).length;
    const entry={side:levels[s.level].side,pattern:[...pattern],selected,hits};s.history.push(entry);
    s.phase=s.history.length===levels.length?'result':'feedback';return entry;
  }
  function result(s){return {hits:s.history.reduce((a,b)=>a+b.hits,0),total,perfect:s.history.filter(e=>e.hits===e.pattern.length).length,levels:s.history.length};}
  function parseLink(url,fallback='en'){
    const p=new URL(url).searchParams,lang=languages.includes(p.get('lang'))?p.get('lang'):languages.includes(fallback)?fallback:'en',seed=G.normalizeSeed(p.get('seed'));
    if(!p.has('seed')&&!p.has('v'))return {lang,seed:null,invalid:false};
    return p.get('v')===String(version)&&seed&&p.getAll('seed').length===1&&p.getAll('v').length===1?{lang,seed,invalid:false}:{lang,seed:null,invalid:true};
  }
  function buildLink(url,seed,lang){if(!G.normalizeSeed(seed)||!languages.includes(lang))throw new TypeError('Invalid link');const u=new URL(url);u.search='';u.hash='';u.searchParams.set('v',String(version));u.searchParams.set('seed',G.normalizeSeed(seed));u.searchParams.set('lang',lang);return u.href;}
  const api={version,languages,levels,total,generate,createRound,begin,conceal,tick,toggle,submit,result,parseLink,buildLink,randomSeed:G.randomSeed};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.MemoryGame=api;
})(globalThis);
