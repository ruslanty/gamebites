'use strict';
const assert=require('node:assert/strict'),test=require('node:test');
const G=require('../src/emoji-game'),C=require('../src/emoji-content');
const seed='abcdef12';
test('every emoji and clue is distinct and translated',()=>{
  assert.equal(new Set(C.items.map(x=>x.id)).size,C.items.length);assert.equal(new Set(C.items.map(x=>x.emoji)).size,C.items.length);
  for(const x of C.items)for(const l of C.languages){assert.ok(x.label[l]);assert.equal(x.clues.length,2);assert.ok(x.clues.every(c=>c[l]));}
  for(const t of Object.values(C.ui))for(const l of C.languages)assert.ok(t[l]);
});
test('10000 seeded decks have all targets once, unique options, complete localization',()=>{
  for(let i=0;i<10000;i++){
    const s=i.toString(16).padStart(8,'0'),next=G.stream(s),seen=new Set();let last;
    for(let j=0;j<C.items.length;j++){
      const q=next();assert.ok(!seen.has(q.id));seen.add(q.id);assert.equal(q.options.length,6);assert.equal(new Set(q.options).size,6);assert.ok(q.options.includes(q.id));
      for(const l of C.languages){const local=G.localize(q,l);assert.ok(local.text&&!/\{\w+\}/.test(local.text));assert.deepEqual(local.options.map(o=>o.id),q.options);assert.ok(local.options.every(o=>o.emoji&&o.label));}last=q.id;
    }assert.notEqual(next().id,last);
  }
});
test('same seed reproduces 100 questions; another seed changes order',()=>{
  const a=G.stream(seed),b=G.stream(seed),c=G.stream('12345678');let differs=false;
  for(let i=0;i<100;i++){const q=a();assert.deepEqual(q,b());if(q.id!==c().id)differs=true;}assert.ok(differs);
});
test('monotonic time, correct points and incorrect two-second penalties',()=>{
  const r=G.createRound(seed,500);assert.equal(G.remaining(r,500),15000);
  assert.equal(G.answer(r,r.question.id,1000),true);assert.equal(G.remaining(r,1000),14500);assert.equal(r.hits,1);
  assert.equal(G.answer(r,r.question.options.find(x=>x!==r.question.id),2000),false);assert.equal(G.remaining(r,2000),11500);assert.deepEqual(G.result(r),{hits:1,misses:1,accuracy:50});
  assert.equal(G.answer(r,r.question.id,13500),null);assert.equal(r.finished,true);assert.deepEqual(G.result(r),{hits:1,misses:1,accuracy:50});
});
test('wrong answer can end a round immediately; no answer at or after deadline',()=>{
  const r=G.createRound(seed,0);assert.equal(G.answer(r,r.question.options.find(x=>x!==r.question.id),14000),false);assert.equal(r.finished,true);assert.equal(G.remaining(r,14000),0);assert.equal(G.answer(r,r.question.id,14000),null);assert.equal(r.history.length,1);
  const idle=G.createRound(seed,0);assert.equal(G.expire(idle,14999),false);assert.equal(G.expire(idle,15000),true);assert.deepEqual(G.result(idle),{hits:0,misses:0,accuracy:null});
  const bad=G.createRound(seed,0);assert.equal(G.answer(bad,'invalid',100),null);assert.equal(bad.history.length,0);
});
test('round links preserve seed and locale, reject malformed or duplicate values',()=>{
  for(const l of C.languages){const link=G.buildLink('https://example.com/sub/emoji.html?old=1#x',seed,l);assert.deepEqual(G.parseLink(link),{lang:l,seed,invalid:false});assert.ok(!link.includes('old'));assert.ok(!link.includes('#'));}
  for(const suffix of ['?seed=bad&v=1','?seed=abcdef12&v=2','?seed=abcdef12&v=1&seed=abcdef12','?seed=abcdef12&v=1&v=1'])assert.ok(G.parseLink('https://example.com/emoji.html'+suffix).invalid);
  assert.deepEqual(G.parseLink('https://example.com/emoji.html','lv'),{lang:'lv',seed:null,invalid:false});
});
