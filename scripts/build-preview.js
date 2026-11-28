// Optional self-contained preview; production serves the source directly.
const fs=require('node:fs'),path=require('node:path');
const base=path.join(__dirname,'..'),read=file=>fs.readFileSync(path.join(base,file),'utf8');
const args=process.argv.slice(2),mode=args.includes('--catalog')?'catalog':args.includes('--memory')?'memory':args.includes('--reflex')?'reflex':args.includes('--emoji')?'emoji':args.includes('--compatibility')?'compatibility':args.includes('--survival')?'survival':args.includes('--dilemma')?'dilemma':args.includes('--friend')?'friend':'chat';
function inline(page){
  let html=read(page+'.html').replace('<html lang="en">','<html lang="en" data-standalone>');
  html=html.replace(/<link rel="stylesheet" href="(src\/[a-z-]+\.css)">/g,(_,file)=>`<style>\n${read(file)}\n</style>`).replace('href="favicon.svg"',`href="data:image/svg+xml,${encodeURIComponent(read('favicon.svg'))}"`);
  const scripts=[];html=html.replace(/<script defer src="(src\/[a-z-]+\.js)"><\/script>/g,(_,file)=>{scripts.push(file);return '';});
  return html.replace('</body>',()=>scripts.map(file=>`<script>\n${read(file).replace(/<\/script/gi,'<\\/script')}\n</script>`).join('\n')+'\n</body>');
}
let html;
if(mode==='catalog'){
  const pages=Object.fromEntries(['index','chat','friend','dilemma','survival','compatibility','emoji','reflex','memory'].map(p=>[p,inline(p)]));
  html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>GameBites</title><style>html,body{margin:0;width:100%;height:100%;background:#f9edff}iframe{display:block;border:0;width:100%;height:100%;height:100dvh}iframe[hidden]{display:none}</style></head><body><script>
const pages=${JSON.stringify(pages).replace(/<\/script/gi,'<\\/script')},frames={};let lang=['en','lv','ru'].includes(navigator.language.split('-')[0])?navigator.language.split('-')[0]:'en';
function show(key){for(const [k,f] of Object.entries(frames))f.hidden=k!==key;if(frames[key]){frames[key].contentDocument?.querySelector('[data-lang="'+lang+'"]')?.click();return;}const f=document.createElement('iframe');f.title={index:'Game catalog',chat:'Group chat',friend:'Friend quiz',dilemma:'Would you rather?',survival:'Can you survive?',compatibility:'How compatible are you?',emoji:'Emoji Rush',reflex:'Reflex Rush',memory:'Memory Flash'}[key];frames[key]=f;f.addEventListener('load',()=>{const d=f.contentDocument;if(!d)return;d.querySelector('[data-lang="'+lang+'"]')?.click();d.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&(a.id==='brand'||a.classList.contains('catalog-card'))){e.preventDefault();e.stopImmediatePropagation();lang=d.documentElement.lang;const h=a.getAttribute('href')||'';show(h.startsWith('chat.html')?'chat':h.startsWith('friend.html')?'friend':h.startsWith('dilemma.html')?'dilemma':h.startsWith('survival.html')?'survival':h.startsWith('compatibility.html')?'compatibility':h.startsWith('emoji.html')?'emoji':h.startsWith('reflex.html')?'reflex':h.startsWith('memory.html')?'memory':'index');return;}const b=e.target.closest('[data-lang]');if(b)lang=b.dataset.lang;},true);});f.srcdoc=pages[key];document.body.append(f);}
show('index');</script></body></html>`;
}else html=inline(mode);
const out=args.find(x=>!x.startsWith('--'))||path.join(base,mode==='catalog'?'collection-preview.html':mode==='chat'?'preview.html':mode+'-preview.html');fs.writeFileSync(out,html);console.log(out);
