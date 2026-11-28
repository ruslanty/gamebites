const test=require('node:test');
const assert=require('node:assert/strict');
const G=require('../src/dilemma-game.js');
const C=require('../src/dilemma-content.js');
const Chat=require('../src/game.js');
const seed=n=>n.toString(16).padStart(8,'0');
test('dilemma: 10,000 deterministic rounds, distinct scenes, bilingual choice identity and no missing text',()=>{
  const positions=[0,0];
  for(let n=0;n<10000;n++){
    const r=G.generate(seed(n));assert.deepEqual(r,G.generate(seed(n)));assert.equal(r.length,7);assert.equal(new Set(r.map(q=>q.id)).size,7);
    for(const q of r){assert.equal(q.options.length,2);positions[q.options[0].id]++;for(const l of C.languages){const x=G.localize(q,l);assert.deepEqual(x.options.map(o=>o.id),q.options.map(o=>o.id));for(const text of [x.context,...x.options.flatMap(o=>[o.reward,o.cost])]){assert.ok(text.trim());assert.doesNotMatch(text,/\{\w+\}|undefined/);}}}
  }
  assert.ok(Math.abs(positions[0]/70000-.5)<.015);
});
test('dilemma: every authored reward/cost combination and parameter in EN/LV/RU',()=>{
  const ids=new Set();for(const f of C.families){assert.ok(!ids.has(f.id));ids.add(f.id);assert.equal(f.sides.length,2);
    let params=[{}];for(const [key,values] of Object.entries(f.params))params=params.flatMap(p=>values.map(v=>({...p,[key]:v})));
    for(const p of params)for(const l of C.languages){assert.ok(Chat.format(f.context[l],p));for(const s of f.sides){assert.ok(s.rewards.length>=2&&s.costs.length>=2);for(const reward of s.rewards)for(const cost of s.costs)for(const fragment of [reward,cost]){const value=Chat.format(fragment[l],p);assert.ok(value);assert.doesNotMatch(value,/\{\w+\}|undefined/);}}}
  }
  for(const [key,translations] of Object.entries(C.ui))for(const l of C.languages)assert.ok(translations[l],key+' '+l);
});
test('dilemma: all 16,384 pairs of seven binary answer vectors',()=>{
  const all=Array.from({length:128},(_,i)=>Array.from(i.toString(2).padStart(7,'0'),Number));
  for(const a of all){assert.deepEqual(G.decode(G.encode(a)),a);for(const b of all){const r=G.compare(a,b);assert.equal(r.total,a.reduce((s,x,i)=>s+Number(x===b[i]),0));assert.equal(r.matches.length,7);assert.deepEqual(r,G.compare(b,a));}}
});
test('dilemma: seed-only, invitation and return URLs preserve stable IDs',()=>{
  const url='https://example.github.io/gamebites/dilemma.html?old=yes#old',a=[0,1,0,1,1,0,1],b=[1,1,0,0,1,0,0];
  for(const lang of C.languages){for(const [x,y] of [[null,null],[a,null],[a,b]]){const link=G.buildLink(url,'abcdef12',lang,x,y);assert.equal(new URL(link).pathname,'/gamebites/dilemma.html');assert.deepEqual(G.parseLink(link),{lang,seed:'abcdef12',a:x,b:y,invalid:false});}}
  assert.deepEqual(G.parseLink('https://example.com/dilemma.html?lang=lv'),{lang:'lv',seed:null,a:null,b:null,invalid:false});
});
test('dilemma: malformed state rejected',()=>{
  for(const s of ['','0','00000000','0000002','100000a',null])assert.equal(G.decode(s),null);
  for(const suffix of ['?v=2&seed=abcdef12','?v=1&seed=oops','?v=1&seed=abcdef12#b=0000000','?v=1&seed=abcdef12#a=0000002','?v=1&seed=abcdef12#a=0000000&a=1111111','?v=1&seed=abcdef12#a=0000000&b=2','?seed=abcdef12'])assert.equal(G.parseLink('https://example.com/dilemma.html'+suffix).invalid,true);
  for(const a of [[0,1],Array(7),[0,0,0,0,0,0,2]]){assert.throws(()=>G.encode(a));assert.throws(()=>G.compare(a,Array(7).fill(0)));}
});
