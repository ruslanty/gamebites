(function () {
  'use strict';
  const p = new URL(location.href).searchParams;
  // Forward chat round parameters to the chat game.
  if (p.has('seed') || p.has('from')) {
    const next = new URL('chat.html', location.href); next.search = location.search;
    location.replace(next.href); return;
  }
  const texts = {
    en: {tag:'PLAY TOGETHER', title:'Games to play with friends', subtitle:'Pick a game, play and share your results.', chat:'Who are you in the group chat?', chatDesc:'Seven familiar situations. Find your chat persona and compare with friends.', friend:'How well do your friends know you?', friendDesc:'Answer seven questions and see how many answers your friends can guess.', dilemma:'Would you rather?', dilemmaDesc:'Choose between two absurd deals, then compare picks with friends.', survival:'Can you survive?',survivalDesc:'Seven days on a deserted island. Gather supplies and find a way home.',compatibility:'How compatible are you?', compatibilityDesc:'Eight everyday situations. See how close your preferences are.', emoji:'Emoji Rush',emojiDesc:'Find the right emoji before the clock runs out.',reflex:'Reflex Rush',reflexDesc:'Wait for green. Avoid the yellow trap and test your reaction.',memory:'Memory Flash',memoryDesc:'Memorize the highlighted cells and rebuild the pattern.',type8:'Memory game · 5 levels',type7:'Reaction game · 5 attempts',type6:'Speed game · 15 seconds', type5:'Preference match · 2 players', type4:'Adventure · 1 player',type3:'Dilemmas · 7 choices', type1:'Personality quiz · 7 situations', type2:'Friend challenge · 2 players', play:'Play', language:'Language'},
    lv: {tag:'SPĒLĒ KOPĀ', title:'Spēles kopā ar draugiem', subtitle:'Izvēlies spēli, spēlē un dalies ar rezultātiem.', chat:'Kas tu esi grupas čatā?', chatDesc:'Septiņas pazīstamas situācijas. Atklāj savu čata tēlu un salīdzini to ar draugiem.', friend:'Cik labi draugi tevi pazīst?', friendDesc:'Atbildi uz septiņiem jautājumiem un uzzini, cik atbilžu draugi uzminēs.', dilemma:'Ko tu izvēlētos?', dilemmaDesc:'Izvēlies vienu no diviem savādiem piedāvājumiem un salīdzini atbildes ar draugiem.', survival:'Vai tu izdzīvosi?',survivalDesc:'Septiņas dienas uz neapdzīvotas salas. Savāc krājumus un atrodi ceļu mājup.',compatibility:'Cik labi jūs saderat?', compatibilityDesc:'Astoņas ikdienas situācijas. Uzziniet, cik līdzīgas ir jūsu izvēles.', emoji:'Emocijzīmju sprints',emojiDesc:'Atrodi īsto emocijzīmi, pirms beidzas laiks.',reflex:'Reakcijas sprints',reflexDesc:'Sagaidi zaļo signālu, izvairies no dzeltenā slazda un pārbaudi reakciju.',memory:'Atmiņas zibsnis',memoryDesc:'Iegaumē izceltās rūtiņas un atjauno rakstu.',type8:'Atmiņas spēle · 5 līmeņi',type7:'Reakcijas spēle · 5 mēģinājumi',type6:'Ātruma spēle · 15 sekundes', type5:'Izvēļu līdzība · 2 spēlētāji', type4:'Piedzīvojums · 1 spēlētājs',type3:'Dilemmas · 7 izvēles', type1:'Personības tests · 7 situācijas', type2:'Izaicinājums draugam · 2 spēlētāji', play:'Spēlēt', language:'Valoda'},
    ru: {tag:'ИГРАЙТЕ ВМЕСТЕ', title:'Игры для компании', subtitle:'Выбирай игру, проходи и делись результатами.', chat:'Кто ты в общем чате?', chatDesc:'Семь знакомых ситуаций. Узнай свой типаж и сравни результаты с друзьями.', friend:'Насколько хорошо тебя знают друзья?', friendDesc:'Ответь на семь вопросов и узнай, сколько ответов угадают друзья.', dilemma:'Что бы ты выбрал?', dilemmaDesc:'Выбирай между двумя абсурдными предложениями и сравнивай ответы с друзьями.', survival:'Выживешь ли ты?',survivalDesc:'Семь дней на необитаемом острове. Собирай припасы и найди дорогу домой.',compatibility:'Насколько вы совместимы?', compatibilityDesc:'Восемь жизненных ситуаций. Узнайте, насколько близки ваши предпочтения.', emoji:'Эмодзи-спринт',emojiDesc:'Найди нужный эмодзи, пока не истекло время.',reflex:'Спринт реакции',reflexDesc:'Дождись зелёного сигнала, не попадайся на жёлтый и проверь реакцию.',memory:'Вспышка памяти',memoryDesc:'Запомни выделенные клетки и восстанови рисунок.',type8:'Игра на память · 5 уровней',type7:'Игра на реакцию · 5 попыток',type6:'Игра на скорость · 15 секунд', type5:'Совпадение предпочтений · 2 игрока', type4:'Приключение · 1 игрок',type3:'Дилеммы · 7 решений', type1:'Тест на типаж · 7 ситуаций', type2:'Вызов другу · 2 игрока', play:'Играть', language:'Язык'}
  };
  const valid = x => Object.hasOwn(texts,x);
  let lang = valid(p.get('lang')) ? p.get('lang') : valid(navigator.language.split('-')[0]) ? navigator.language.split('-')[0] : 'en';
  const $ = id => document.getElementById(id);
  function el(tag, cls, text) { const n = document.createElement(tag); n.className = cls; if(text) n.textContent=text; return n; }
  function render() {
    const t=texts[lang]; document.documentElement.lang=lang; document.title='GameBites — '+t.title;
    $('languages').setAttribute('aria-label',t.language);
    for(const b of $('languages').querySelectorAll('button')) b.setAttribute('aria-pressed',String(b.dataset.lang===lang));
    $('brand').href='index.html?lang='+lang;
    const hero=el('section','hero'); hero.append(el('p','eyebrow',t.tag),el('h1','',t.title),el('p','',t.subtitle));
    const grid=el('div','catalog-grid');
    for(const [page,icon,color,title,desc,type] of [['chat.html','👻','chat',t.chat,t.chatDesc,t.type1],['friend.html','🤝','friend',t.friend,t.friendDesc,t.type2],['dilemma.html','A ⚡ B','dilemma',t.dilemma,t.dilemmaDesc,t.type3],['survival.html','🏝️','survival',t.survival,t.survivalDesc,t.type4],['compatibility.html','💘','compatibility',t.compatibility,t.compatibilityDesc,t.type5],['emoji.html','⚡😎','emoji',t.emoji,t.emojiDesc,t.type6],['reflex.html','🚦','reflex',t.reflex,t.reflexDesc,t.type7],['memory.html','🧩','memory',t.memory,t.memoryDesc,t.type8]]){
      const a=el('a','catalog-card panel'); a.href=page+'?lang='+lang; a.dataset.game=color;
      const art=el('div','catalog-art',icon); art.dataset.game=color; art.setAttribute('aria-hidden','true');
      a.append(art,el('p','eyebrow',type),el('h2','',title),el('p','catalog-desc',desc),el('span','catalog-play',t.play+' →')); grid.append(a);
    }
    $('catalog').replaceChildren(hero,grid);
  }
  $('languages').addEventListener('click',e=>{const next=e.target.closest('button')?.dataset.lang;if(!valid(next))return;lang=next;try{history.replaceState(null,'','?lang='+lang);}catch(_){}render();});
  render();
})();
