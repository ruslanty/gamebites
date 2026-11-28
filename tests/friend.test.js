const test=require('node:test');
const assert=require('node:assert/strict');
const C=require('../src/friend-content.js');
const G=require('../src/friend-game.js');
const locales=C.languages;
const seed='b00b1e55', url='https://example.github.io/gamebites/friend.html';
const owner=[0,1,2,3,0,1,2], guesses=[0,0,2,0,0,3,2];
test('14 scene families with complete, compatible multilingual fragments',()=>{
  assert.equal(C.families.length,14);assert.equal(new Set(C.families.map(f=>f.id)).size,C.families.length);
  for(const f of C.families){assert.equal(f.choices.length,4);assert.equal(f.setups.length,2);assert.equal(f.prompts.length,2);for(const v of f.choices)assert.equal(v.length,2);
    for(const frag of [...f.setups,...f.prompts,...f.choices.flat()])for(const lang of locales)assert.ok(frag[lang]?.trim());
    const paramsList=Object.entries(f.params).reduce((all,[k,values])=>all.flatMap(p=>values.map(v=>({...p,[k]:v}))),[{}]);
    for(const params of paramsList)for(let s=0;s<2;s++)for(let p=0;p<2;p++)for(let bits=0;bits<16;bits++)for(const lang of locales){
      const q=G.localize({id:f.id,setup:s,prompt:p,params,options:[0,1,2,3].map(id=>({id,variant:(bits>>id)&1}))},lang);
      assert.ok(q.setup&&q.prompt&&!/[{}]/.test(q.setup+q.prompt));assert.equal(new Set(q.options.map(o=>o.text)).size,4);for(const o of q.options)assert.ok(o.text&&!/[{}]/.test(o.text));
    }
  }
  for(const frag of Object.values(C.ui))for(const lang of locales)assert.ok(frag[lang]?.trim());
});
test('10,000 reproducible rounds with 7 different situations, locale-independent answers and shuffled positions',()=>{
  const seen=new Set(),positions=Array.from({length:4},()=>[0,0,0,0]);
  for(let i=0;i<10000;i++){
    const s=((i*2654435761)>>>0).toString(16).padStart(8,'0'),r=G.generate(s);seen.add(JSON.stringify(r));assert.deepEqual(r,G.generate(s.toUpperCase()));assert.equal(r.length,7);assert.equal(new Set(r.map(q=>q.id)).size,7);
    for(const q of r){assert.deepEqual(q.options.map(x=>x.id).sort(),[0,1,2,3]);q.options.forEach((o,i)=>positions[o.id][i]++);for(const lang of locales){const l=G.localize(q,lang);assert.deepEqual(l.options.map(o=>o.id),q.options.map(o=>o.id));assert.equal(new Set(l.options.map(o=>o.text)).size,4);assert.ok(!/[{}]/.test(l.setup+l.prompt+l.options.map(o=>o.text).join('')));}}
  }
  assert.equal(seen.size,10000);for(const row of positions)for(const n of row)assert.ok(n>16800&&n<18200);
});
test('all 16,384 answer vectors encode/decode and score exactly',()=>{
  const codes=new Set();for(let n=0;n<4**7;n++){const a=Array.from({length:7},(_,i)=>(n>>(2*(6-i)))&3);const enc=G.encode(a);codes.add(enc);assert.deepEqual(G.decode(enc),a);assert.equal(G.score(a,a).total,7);const g=a.map((x,i)=>i<n%8?x:(x+1)%4);assert.equal(G.score(a,g).total,n%8);}
  assert.equal(codes.size,16384);assert.deepEqual(G.score(owner,guesses),{matches:[true,false,true,false,true,false,true],total:4});assert.throws(()=>G.score(owner,[]));assert.throws(()=>G.encode(Array(7)));assert.equal(G.decode('zzz'),null);assert.equal(G.decode('00!'),null);
});
test('invite and return links preserve path, seed, answers, score and language',()=>{
  for(const lang of locales){const invite=G.buildLink(url+'?old=1#old',seed,lang,owner),ret=G.buildLink(invite,seed,lang,owner,guesses);assert.equal(new URL(invite).pathname,'/gamebites/friend.html');assert.deepEqual(G.parseLink(invite),{lang,seed,answers:owner,guesses:null,invalid:false});assert.deepEqual(G.parseLink(ret),{lang,seed,answers:owner,guesses,invalid:false});assert.equal(new URL(invite).searchParams.has('a'),false);assert.equal(G.score(G.parseLink(ret).answers,G.parseLink(ret).guesses).total,4);}
});
test('malformed and unknown-version links cannot start a guess or result',()=>{
  const valid=G.buildLink(url,seed,'ru',owner);for(const bad of [valid.replace('v=1','v=2'),valid.replace(seed,'bad'),valid.split('#')[0],valid+'fooo',valid+'&g=zzz',valid+'&a=000',valid.replace('#a=','#g=')]){const p=G.parseLink(bad);assert.equal(p.invalid,true);assert.equal(p.answers,null);assert.equal(p.guesses,null);}
  assert.deepEqual(G.parseLink(url+'?lang=lv'),{lang:'lv',seed:null,answers:null,guesses:null,invalid:false});assert.equal(G.parseLink(url+'?lang=wrong','ru').lang,'ru');
});
