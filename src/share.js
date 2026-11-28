/* Shared delivery for invitations and result cards. No external service. */
(function(root){
  'use strict';
  const labels={en:{share:'Share result',copy:'Copy result',copied:'Copied!'},lv:{share:'Dalīties ar rezultātu',copy:'Kopēt rezultātu',copied:'Nokopēts!'},ru:{share:'Поделиться результатом',copy:'Скопировать результат',copied:'Скопировано!'}};
  function online(){return ['https:','http:'].includes(location.protocol)&&!document.documentElement.hasAttribute('data-standalone');}
  function pngFile(canvas,filename){
    // Keep encoding synchronous: native sharing needs the original click activation.
    const data=canvas.toDataURL('image/png');
    if(!data.startsWith('data:image/png;base64,'))throw Error('PNG');
    const bytes=Uint8Array.from(atob(data.split(',')[1]),c=>c.charCodeAt(0));
    return new File([bytes],filename,{type:'image/png'});
  }
  async function copy(text,{copied,manual},nav=root.navigator){
    try{await nav.clipboard.writeText(text);}catch(_){manual(text);return 'manual';}
    copied();return 'copied';
  }
  async function share({title,text,url='',card,filename,fallbackText},fallback,nav=root.navigator){
    const data={title,text,...(url?{url}:{})};
    if(typeof nav.share==='function'){
      if(card&&typeof nav.canShare==='function'){
        try{
          const withFile={...data,files:[pngFile(card(),filename)]};
          if(nav.canShare(withFile)){await nav.share(withFile);return 'file';}
        }catch(e){if(e?.name==='AbortError')return 'cancelled';}
      }
      try{await nav.share(data);return 'native';}catch(e){if(e?.name==='AbortError')return 'cancelled';}
    }
    return copy(fallbackText??[text,url].filter(Boolean).join('\n'),fallback,nav);
  }
  async function save(card,filename){
    const canvas=card();
    const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
    if(!blob)throw Error('PNG');
    const url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download=filename;document.body.append(a);
    try{a.click();}finally{a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  }
  const api={labels,online,copy,share,save,pngFile};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.SocialShare=api;
})(globalThis);
