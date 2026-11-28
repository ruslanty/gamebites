'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),G=require('../src/reflex-game');
const seed='aabbccdd';
function roundWith(phases){const r=G.createRound(seed);r.schedule=Array.from({length:5},()=>phases);return r;}
test('10,000 seeded schedules allow zero to five traps and both yellow exits',()=>{
  const counts=Array(6).fill(0),positions=Array(5).fill(0);let total=0,direct=0;
  for(let i=0;i<10000;i++){
    const s=i.toString(16).padStart(8,'0'),r=G.generate(s);
    assert.deepEqual(r,G.generate(s));assert.equal(r.length,5);
    let traps=0;
    r.forEach((p,j)=>{
      assert.ok([1,2,3].includes(p.length));assert.equal(p[0].phase,'red');
      assert.ok(Number.isInteger(p[0].duration)&&p[0].duration>=1300&&p[0].duration<=4000);
      if(p.length>1){
        traps++;positions[j]++;assert.equal(p[1].phase,'yellow');
        assert.ok(Number.isInteger(p[1].duration)&&p[1].duration>=350&&p[1].duration<=650);
        if(p.length===2)direct++;
        else {assert.equal(p[2].phase,'red');assert.ok(Number.isInteger(p[2].duration)&&p[2].duration>=500&&p[2].duration<=1700);}
      }
    });
    total+=traps;counts[traps]++;
  }
  assert.ok(counts.every(n=>n>0));
  for(let k=0;k<6;k++)assert.ok(Math.abs(counts[k]/10000-[1,5,10,10,5,1][k]/32)<0.025);
  assert.ok(positions.every(n=>Math.abs(n/10000-0.5)<0.025));
  assert.ok(Math.abs(direct/total-0.5)<0.025);
});
test('yellow can transition directly to green and starts a fresh reaction clock',()=>{
  const r=roundWith([{phase:'red',duration:1300},{phase:'yellow',duration:500}]);
  assert.equal(G.begin(r,0),true);assert.equal(G.paint(r,1300),'yellow');
  assert.equal(G.paint(r,1799),'yellow');assert.equal(G.paint(r,1900),'green');
  assert.equal(r.greenAt,1900);assert.equal(G.press(r,2150),'hit');
  assert.deepEqual(r.history,[{outcome:'hit',ms:250}]);
});
test('late frames never backdate green; yellow and red must actually be displayed',()=>{
  const r=roundWith([{phase:'red',duration:1000},{phase:'yellow',duration:400},{phase:'red',duration:600}]);G.begin(r,0);assert.equal(G.paint(r,5000),'yellow');assert.equal(r.due,5400);assert.equal(G.paint(r,5300),'yellow');assert.equal(G.paint(r,6000),'red');assert.equal(r.due,6600);assert.equal(G.paint(r,7000),'green');assert.equal(r.greenAt,7000);assert.equal(G.press(r,7253.8),'hit');assert.deepEqual(r.history,[{outcome:'hit',ms:254}]);
});
test('early and yellow presses consume one attempt, including duplicate events',()=>{
 const r=roundWith([{phase:'red',duration:1000},{phase:'yellow',duration:400},{phase:'red',duration:600}]);G.begin(r,0);assert.equal(G.press(r,999),'early');assert.equal(G.press(r,1000),null);assert.equal(G.begin(r,2000),true);G.paint(r,3000);assert.equal(G.press(r,3001),'trap');assert.equal(r.history.length,2);
});
test('timeout boundary, tab interruption and no negative timing',()=>{
 const r=roundWith([{phase:'red',duration:1000}]);G.begin(r,0);G.paint(r,1000);assert.equal(G.press(r,999),null);assert.equal(G.press(r,4000),'timeout');G.begin(r,4500);assert.equal(G.interrupt(r),'interrupted');G.begin(r,5000);G.paint(r,6000);assert.equal(G.paint(r,8999),'green');assert.equal(G.paint(r,9000),'feedback');assert.equal(G.interrupt(r),null);assert.deepEqual(G.result(r),{hits:0,errors:3,average:null,best:null});
});
test('five attempts terminate and average excludes errors',()=>{
 const r=roundWith([{phase:'red',duration:1000}]);for(let i=0;i<5;i++){const t=i*5000;assert.equal(G.begin(r,t),true);if(i===0||i===2){G.press(r,t+1);}else{G.paint(r,t+1000);G.press(r,t+1000+[0,200,0,300,400][i]);}}
 assert.equal(r.phase,'result');assert.equal(G.begin(r,99999),false);assert.equal(G.press(r,99999),null);assert.deepEqual(G.result(r),{hits:3,errors:2,average:300,best:200});
});
test('seed links round-trip across languages and reject invalid versions and duplicates',()=>{
 for(const l of G.languages){const url=G.buildLink('https://example.org/games/reflex.html?junk=1#old',seed,l);assert.deepEqual(G.parseLink(url),{lang:l,seed,invalid:false});assert.equal(new URL(url).hash,'');assert.equal(new URL(url).searchParams.get('v'),'2');}
 assert.equal(G.parseLink('https://example.org/?v=1&seed='+seed).invalid,true);assert.equal(G.parseLink('https://example.org/?v=2&seed='+seed+'&seed='+seed).invalid,true);assert.throws(()=>G.generate('bad'));
});
