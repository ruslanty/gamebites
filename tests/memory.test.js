'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),G=require('../src/memory-game');
const seed='abcdef12';
test('10,000 deterministic patterns have unique cells and increasing target counts',()=>{
  const masks=new Set();for(let i=0;i<10000;i++){const s=i.toString(16).padStart(8,'0'),p=G.generate(s);assert.deepEqual(p,G.generate(s));assert.deepEqual(p.map(x=>x.length),[4,6,8,10,12]);for(const [level,cells] of p.entries()){assert.equal(new Set(cells).size,cells.length);assert.ok(cells.every(n=>Number.isInteger(n)&&n>=0&&n<G.levels[level].side**2));}masks.add(JSON.stringify(p));}assert.equal(masks.size,10000);assert.throws(()=>G.generate('bad'));
});
test('first memorization lasts 2000 ms, cannot select before recall, and hidden page conceals early',()=>{
  const s=G.createRound(seed);assert.equal(G.toggle(s,0),false);assert.equal(G.begin(s,100),true);assert.equal(G.begin(s,200),false);assert.equal(G.tick(s,2099),false);assert.equal(G.toggle(s,0),false);assert.equal(G.tick(s,2100),true);assert.equal(s.phase,'recall');assert.equal(G.tick(s,9999),false);assert.equal(G.conceal(s),false);
  const t=G.createRound(seed);G.begin(t,0);assert.equal(G.conceal(t),true);assert.equal(t.phase,'recall');assert.equal(t.deadline,null);
});
test('selection cap, deselection, invalid cells and incomplete submission',()=>{
  const s=G.createRound(seed);G.begin(s,0);G.tick(s,2000);assert.equal(G.submit(s),null);for(const i of [-1,16,1.1,'2'])assert.equal(G.toggle(s,i),false);for(const i of [0,1,2,3])assert.equal(G.toggle(s,i),true);assert.equal(G.toggle(s,4),false);assert.equal(G.toggle(s,1),true);assert.equal(G.toggle(s,4),true);assert.ok(G.submit(s));assert.equal(G.submit(s),null);assert.equal(G.toggle(s,4),false);
});
test('all five levels score actual overlap, perfect and all-wrong results',()=>{
  for(const perfect of [true,false]){const s=G.createRound(seed);for(let i=0;i<5;i++){assert.equal(G.begin(s,i*3000),true);G.tick(s,i*3000+G.levels[i].duration);const p=s.patterns[i],picked=perfect?p:Array.from({length:G.levels[i].side**2},(_,n)=>n).filter(n=>!p.includes(n)).slice(0,p.length);picked.forEach(n=>assert.equal(G.toggle(s,n),true));const e=G.submit(s);assert.equal(e.hits,perfect?p.length:0);}assert.equal(s.phase,'result');assert.equal(G.begin(s,99999),false);assert.deepEqual(G.result(s),{hits:perfect?40:0,total:40,perfect:perfect?5:0,levels:5});}
});
test('partial overlap is counted without revealing future patterns',()=>{const s=G.createRound(seed);G.begin(s,0);G.tick(s,2000);const p=s.patterns[0];[p[0],p[1],...Array.from({length:16},(_,i)=>i).filter(i=>!p.includes(i)).slice(0,2)].forEach(i=>G.toggle(s,i));assert.equal(G.submit(s).hits,2);assert.deepEqual(G.result(s),{hits:2,total:40,perfect:0,levels:1});});
test('seed-only links preserve round across locales and reject malformed versions and seeds',()=>{
  for(const l of G.languages){const url=G.buildLink('https://example.org/gamebites/memory.html?junk=1#old',seed,l);assert.deepEqual(G.parseLink(url),{lang:l,seed,invalid:false});assert.equal(new URL(url).hash,'');assert.equal(new URL(url).searchParams.get('v'),'2');}for(const u of ['?v=1&seed='+seed,'?v=2&seed=bad','?v=2&seed='+seed+'&seed='+seed,'?seed='+seed])assert.equal(G.parseLink('https://example.org/'+u).invalid,true);assert.deepEqual(G.parseLink('https://example.org/', 'lv'),{lang:'lv',seed:null,invalid:false});
});

test('all level sizes and display deadlines match the approved progression',()=>{
  assert.deepEqual(G.levels.map(l=>[l.side,l.count,l.duration]),[[4,4,2000],[4,6,2000],[5,8,1800],[5,10,1500],[6,12,1500]]);
  const s=G.createRound(seed);
  for(const [i,l] of G.levels.entries()){
    const now=i*5000;assert.equal(G.begin(s,now),true);assert.equal(s.deadline,now+l.duration);
    assert.equal(G.tick(s,s.deadline-1),false);assert.equal(G.tick(s,s.deadline),true);
    assert.equal(G.toggle(s,l.side**2),false);
    assert.equal(G.toggle(s,l.side**2-1),true);assert.equal(G.toggle(s,l.side**2-1),true);
    s.patterns[i].forEach(cell=>assert.equal(G.toggle(s,cell),true));
    const entry=G.submit(s);assert.equal(entry.side,l.side);assert.equal(entry.hits,l.count);
  }
  assert.deepEqual(G.result(s),{hits:40,total:40,perfect:5,levels:5});
});
