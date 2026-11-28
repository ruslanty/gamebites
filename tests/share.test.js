const test=require('node:test');
const assert=require('node:assert/strict');
const S=require('../src/share.js');
const url='https://example.com/gamebites/chat.html?v=1&seed=abcdef12&lang=ru';
const payload={title:'Game',text:'Result',url,card:()=>({toDataURL:()=> 'data:image/png;base64,AQID'}),filename:'result.png'};
function fixture(nav={}){const calls=[];return {calls,nav:{clipboard:{writeText:async value=>calls.push(['clipboard',value])},...nav},fallback:{copied:()=>calls.push(['copied']),manual:value=>calls.push(['manual',value])}};}
test('result shares its PNG and the hosted URL in the first native request',async()=>{
  const f=fixture({canShare:data=>data.files[0].type==='image/png',share:async data=>f.calls.push(['share',data])});
  const pending=S.share(payload,f.fallback,f.nav);assert.equal(f.calls.length,1);assert.equal(await pending,'file');
  const data=f.calls[0][1];assert.equal(data.url,url);assert.equal(data.text,'Result');assert.equal(data.files[0].name,'result.png');assert.deepEqual([...new Uint8Array(await data.files[0].arrayBuffer())],[1,2,3]);
});
test('unsupported file sharing still sends the native text and URL',async()=>{
  const f=fixture({canShare:()=>false,share:async data=>f.calls.push(['share',data])});
  assert.equal(await S.share(payload,f.fallback,f.nav),'native');assert.deepEqual(f.calls,[['share',{title:'Game',text:'Result',url}]]);
});
test('cancel never triggers a second share or clipboard write',async()=>{
  const f=fixture({canShare:()=>true,share:async()=>{throw Object.assign(Error(),{name:'AbortError'});}});
  assert.equal(await S.share(payload,f.fallback,f.nav),'cancelled');assert.deepEqual(f.calls,[]);
});
test('no native sharing falls back to clipboard, then manual copy',async()=>{
  const f=fixture();assert.equal(await S.share(payload,f.fallback,f.nav),'copied');assert.deepEqual(f.calls,[['clipboard','Result\n'+url],['copied']]);
  const g=fixture({clipboard:{writeText:async()=>{throw Error('denied');}}});assert.equal(await S.share(payload,g.fallback,g.nav),'manual');assert.deepEqual(g.calls,[['manual','Result\n'+url]]);
});
test('file errors fall back without corrupting invitation links or offline results',async()=>{
  const f=fixture({canShare:()=>true,share:async data=>{if(data.files)throw Error('unsupported');f.calls.push(['share',data]);}});
  assert.equal(await S.share(payload,f.fallback,f.nav),'native');assert.deepEqual(f.calls,[['share',{title:'Game',text:'Result',url}]]);
  const g=fixture();assert.equal(await S.share({title:'Game',text:'Invite',url,fallbackText:url},g.fallback,g.nav),'copied');assert.deepEqual(g.calls,[['clipboard',url],['copied']]);
  const h=fixture();assert.equal(await S.share({...payload,url:''},h.fallback,h.nav),'copied');assert.deepEqual(h.calls,[['clipboard','Result'],['copied']]);
});
