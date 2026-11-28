/* Seeded signal schedule; timings are measured only after the green signal is displayed. */
(function(root){
  'use strict';
  const G=typeof module==='object'&&module.exports?require('./game.js'):root.ChatGame;
  const attempts=5,timeout=3000,version=2,languages=['en','lv','ru'];
  const validLang=l=>languages.includes(l);
  function generate(seed){
    seed=G.normalizeSeed(seed);if(!seed)throw new TypeError('Invalid seed');
    const random=G.rng(seed),int=(a,b)=>a+Math.floor(random()*(b-a+1));
    return Array.from({length:attempts},()=>{
      // Same initial wait distribution regardless of the upcoming signal.
      const phases=[{phase:'red',duration:int(1300,4000)}];
      if(random()<0.5){
        phases.push({phase:'yellow',duration:int(350,650)});
        if(random()<0.5)phases.push({phase:'red',duration:int(500,1700)});
      }
      return phases;
    });
  }
  function createRound(seed){return {schedule:generate(seed),history:[],stage:-1,phase:'ready',due:null,greenAt:null};}
  function begin(s,now){
    if(s.phase!=='ready'&&s.phase!=='feedback'||s.history.length>=attempts)return false;
    s.stage=0;s.phase='red';s.due=now+s.schedule[s.history.length][0].duration;s.greenAt=null;return true;
  }
  function finish(s,outcome,ms=null){s.history.push({outcome,ms});s.phase=s.history.length===attempts?'result':'feedback';s.due=null;s.greenAt=null;return outcome;}
  // Advance at most one stage per paint. Never backdate a green signal to a scheduled deadline.
  function paint(s,now){
    if(s.phase==='green'){if(now-s.greenAt>=timeout)finish(s,'timeout');return s.phase;}
    if((s.phase!=='red'&&s.phase!=='yellow')||now<s.due)return s.phase;
    const next=s.schedule[s.history.length][++s.stage];
    if(next){s.phase=next.phase;s.due=now+next.duration;}else{s.phase='green';s.greenAt=now;s.due=null;}
    return s.phase;
  }
  function press(s,now){
    if(s.phase==='red')return finish(s,'early');
    if(s.phase==='yellow')return finish(s,'trap');
    if(s.phase!=='green')return null;
    const elapsed=now-s.greenAt;
    if(elapsed<0)return null;
    return elapsed>=timeout?finish(s,'timeout'):finish(s,'hit',Math.round(elapsed));
  }
  function interrupt(s){if(['red','yellow','green'].includes(s.phase))return finish(s,'interrupted');return null;}
  function result(s){
    const times=s.history.filter(x=>x.outcome==='hit').map(x=>x.ms);
    return {hits:times.length,errors:s.history.length-times.length,average:times.length?Math.round(times.reduce((a,b)=>a+b,0)/times.length):null,best:times.length?Math.min(...times):null};
  }
  function parseLink(url,fallback='en'){
    const p=new URL(url).searchParams,lang=validLang(p.get('lang'))?p.get('lang'):validLang(fallback)?fallback:'en',seed=G.normalizeSeed(p.get('seed'));
    if(!p.has('seed')&&!p.has('v'))return {lang,seed:null,invalid:false};
    return p.get('v')===String(version)&&seed&&p.getAll('seed').length===1&&p.getAll('v').length===1?{lang,seed,invalid:false}:{lang,seed:null,invalid:true};
  }
  function buildLink(url,seed,lang){if(!G.normalizeSeed(seed)||!validLang(lang))throw new TypeError('Invalid link');const u=new URL(url);u.search='';u.hash='';u.searchParams.set('v',String(version));u.searchParams.set('seed',G.normalizeSeed(seed));u.searchParams.set('lang',lang);return u.href;}
  const api={attempts,timeout,languages,generate,createRound,begin,paint,press,interrupt,result,parseLink,buildLink,randomSeed:G.randomSeed};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.ReflexGame=api;
})(globalThis);
