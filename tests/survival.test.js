const test=require('node:test'),assert=require('node:assert/strict');
const G=require('../src/survival-game'),C=require('../src/survival-content');
const seed=n=>n.toString(16).padStart(8,'0');
function canWin(r,s){if(s.ending)return s.ending==='rescued';return r[s.day].options.some(id=>canWin(r,G.advance(s,r[s.day],id).next));}
function checkState(s){for(const k of G.keys){assert.ok(Number.isInteger(s[k])&&s[k]>=0&&s[k]<=G.limits[k],k);}
  assert.equal(new Set(s.gear).size,s.gear.length);assert.ok(s.gear.every(k=>Object.hasOwn(C.items,k)));assert.ok(s.day<=7);
  if(s.ending==='rescued'){assert.equal(s.day,7);assert.equal(s.signal,3);assert.ok(s.health>0);}else if(s.ending==='stranded'){assert.equal(s.day,7);assert.ok(s.signal<3&&s.health>0);}else if(s.ending==='lost')assert.equal(s.health,0);else assert.ok(s.health>0&&s.day<7);}
test('survival: 10,000 deterministic, distinct, winnable islands with EN/LV/RU and varied endings',()=>{
  const endings={rescued:0,stranded:0,lost:0};
  for(let i=0;i<10000;i++){
    const r=G.generate(seed(i));assert.deepEqual(r,G.generate(seed(i)));assert.equal(new Set(r.map(q=>q.id)).size,7);assert.equal(r[6].id,'rescue');
    assert.equal(r.filter(q=>C.families.find(f=>f.id===q.id).kind==='supply').length,3);
    for(const q of r){assert.equal(new Set(q.options).size,3);for(const l of C.languages){const x=G.localize(q,l);assert.deepEqual(x.options.map(o=>o.id),q.options);for(const v of [x.title,x.text,...x.options.flatMap(o=>[o.title,o.after])]){assert.ok(v.trim());assert.doesNotMatch(v,/\{\w+\}|undefined/);}}}
    assert.ok(canWin(r,G.initial()),'No rescue path on '+seed(i));
    let s=G.initial();while(!s.ending){const snapshot=JSON.stringify(s),o=G.advance(s,r[s.day],r[s.day].options[0]);assert.equal(JSON.stringify(s),snapshot);checkState(o.next);for(const k of G.keys)assert.equal(o.delta[k],o.next[k]-s[k]);s=o.next;}endings[s.ending]++;
  }
  for(const n of Object.values(endings))assert.ok(n>0);
  console.log('10,000 islands, first-option play:',endings);
});
test('survival: every reachable action on 40 islands respects resource limits and deterministic endings',()=>{
  const reached=new Set();let terminal=0;
  function walk(r,s){checkState(s);if(s.ending){reached.add(s.ending);terminal++;return;}for(const id of r[s.day].options){const out=G.advance(s,r[s.day],id);assert.equal(out.next.day,s.day+1);assert.equal(new Set(out.next.gear).size,out.next.gear.length);walk(r,out.next);}}
  for(let n=0;n<40;n++)walk(G.generate(seed(n*12345)),G.initial());assert.deepEqual([...reached].sort(),['lost','rescued','stranded']);assert.ok(terminal>10000);console.log('Terminal paths checked:',terminal);
});
test('survival: equipment bonus, daily consumption, cap and lack of supplies',()=>{
  const q={id:'ridge',scene:0,params:{amount:3},options:['signal','water','food']};const s=G.initial(),without=G.advance(s,q,'signal'),withRope=G.advance({...s,gear:['rope']},q,'signal');assert.equal(withRope.next.health,without.next.health+1);assert.equal(withRope.bonus,'rope');assert.equal(withRope.next.signal,1);assert.equal(withRope.next.water,s.water-1);assert.equal(withRope.next.food,s.food-1);
  const crates={id:'crates',scene:0,params:{amount:4},options:['water','food','gear']};const o=G.advance({...s,water:6},crates,'water');assert.equal(o.next.water,5);assert.equal(G.advance(s,crates,'gear').found,'rope');assert.equal(G.advance({...s,gear:['rope']},crates,'gear').found,null);
  const beach={id:'beach',scene:0,params:{amount:3},options:['signal','food','rest']};const depleted=G.advance({...s,water:0,food:0},beach,'signal');assert.equal(depleted.missing,3);assert.equal(depleted.next.ending,'lost');assert.throws(()=>G.advance(depleted.next,beach,'signal'));assert.throws(()=>G.advance(s,beach,'bad'));
});
test('survival: all content and UI keys have translations and compatible data',()=>{
  for(const group of [C.items,C.resources,C.ui])for(const [key,v] of Object.entries(group))for(const l of C.languages)assert.ok(v[l],key+' '+l);
  for(const f of C.families){assert.equal(f.actions.length,3);assert.equal(new Set(f.actions.map(a=>a.id)).size,3);for(const a of f.actions){if(a.item)assert.ok(C.items[a.item]);if(a.bonus)assert.ok(C.items[a.bonus.item]);for(const [k,v] of Object.entries(a.effects)){assert.ok(G.keys.includes(k));if(typeof v==='string')assert.ok(f.params[v.slice(1,-1)]);else assert.ok(Number.isInteger(v));}}}
});
test('survival: versioned island links, locale changes and malformed seed rejection',()=>{
  for(const lang of C.languages){const url=G.buildLink('https://example.github.io/gamebites/survival.html?old=yes#old','ABCDEF12',lang);assert.equal(new URL(url).pathname,'/gamebites/survival.html');assert.deepEqual(G.parseLink(url),{lang,seed:'abcdef12',invalid:false});}
  for(const suffix of ['?seed=abcdef12','?v=2&seed=abcdef12','?v=1&seed=oops','?v=1&seed=abcdef12&seed=00000000'])assert.equal(G.parseLink('https://example.com/survival.html'+suffix).invalid,true);
  assert.deepEqual(G.parseLink('https://example.com/survival.html?lang=ru'),{lang:'ru',seed:null,invalid:false});
});
