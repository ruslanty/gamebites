(function () {
  'use strict';
  const { roles, ui, languages } = ChatContent;
  const G = ChatGame;
  const $ = id => document.getElementById(id);
  const fallbackLang = (navigator.language || 'en').split('-')[0];
  const initial = G.parseLink(location.href, fallbackLang);
  const state = { lang: initial.lang, seed: initial.seed || G.randomSeed(), from: initial.from, screen: 'intro', step: 0, answers: [] };
  let round = G.generate(state.seed);
  let toastTimer;
  const tr = key => ui[key][state.lang];
  const name = role => roles[role].name[state.lang];
  const root = $('game');
  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function button(text, cls, handler) {
    const node = el('button', cls, text);
    node.type = 'button';
    node.addEventListener('click', handler);
    return node;
  }
  function heading(tag, text) {
    const node = el(tag, '', text);
    if (tag === 'h1') { node.id = 'screen-title'; node.tabIndex = -1; }
    return node;
  }
  function updateURL() {
    try { history.replaceState(null, '', G.buildLink(location.href, state.seed, state.lang, state.from)); }
    catch (_) { /* Some file:// browsers restrict history changes. The game still works. */ }
  }
  function notify(message) {
    const toast = $('toast');
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.hidden = false;
    toastTimer = setTimeout(() => { toast.hidden = true; }, 4500);
  }
  function showIntro() {
    const hero = el('section', 'hero');
    hero.append(el('p', 'eyebrow', tr('tag')), heading('h1', tr('title')), el('p', '', tr('subtitle')));
    const panel = el('section', 'panel intro');
    if (state.from) {
      const friend = el('div', 'friend-box', tr('friend'));
      friend.append(el('strong', '', `${roles[state.from].icon} ${name(state.from)}`), el('small', '', tr('from')));
      panel.append(friend);
    }
    const avatars = el('div', 'avatars');
    avatars.setAttribute('aria-hidden', 'true');
    for (const role of G.roles) avatars.append(el('span', 'avatar', roles[role].icon));
    panel.append(avatars, heading('h2', tr('introTitle')), el('p', 'description', tr('introText')), button(tr('start') + '  →', 'button primary', () => { state.screen = 'question'; state.step = 0; state.answers = []; render(true); }), el('p', 'meta', tr('meta')));
    root.append(hero, panel);
  }
  function showQuestion() {
    const q = G.localize(round[state.step], state.lang);
    const panel = el('section', 'panel question-panel');
    const top = el('div', 'question-top');
    top.append(el('span', '', tr('situation')), el('span', '', `${state.step + 1} / ${G.roundLength}`));
    const progress = el('div', 'progress');
    progress.setAttribute('role', 'progressbar');
    progress.setAttribute('aria-label', tr('situation'));
    progress.setAttribute('aria-valuemin', '1');
    progress.setAttribute('aria-valuemax', String(G.roundLength));
    progress.setAttribute('aria-valuenow', String(state.step + 1));
    for (let i = 0; i < G.roundLength; i++) progress.append(el('span', i < state.step ? 'done' : i === state.step ? 'current' : ''));
    const options = el('div', 'options');
    q.options.forEach((option, i) => {
      const choice = button('', 'option', event => {
        if (event.detail > 1) return; // Ignore the second click of a double-click.
        state.answers[state.step] = option.role;
        if (state.step === G.roundLength - 1) { state.screen = 'result'; }
        else state.step++;
        render(true);
      });
      choice.setAttribute('aria-pressed', String(state.answers[state.step] === option.role));
      const letter = el('span', 'letter', String.fromCharCode(65 + i));
      letter.setAttribute('aria-hidden', 'true');
      choice.append(letter, el('span', 'answer', option.text));
      options.append(choice);
    });
    const bottom = el('div', 'question-bottom');
    const back = button('←  ' + tr('back'), 'back', () => {
      if (state.step === 0) state.screen = 'intro'; else state.step--;
      render(true);
    });
    bottom.append(back, el('span', 'round-hint', tr('round')));
    panel.append(top, progress, heading('h1', q.text), el('p', 'question-prompt', tr('question')), options, bottom);
    root.append(panel);
  }
  function shareLink(winner) { return G.buildLink(location.href, state.seed, state.lang, winner); }
  function shareText(winner) { return G.format(tr('shareText'), { name: name(winner) }); }
  function canShareLink() { return SocialShare.online(); }
  function manualCopy(text) {
    const dialog = $('share-dialog');
    $('dialog-title').textContent = tr('shareFallback');
    $('share-value').value = text;
    $('close-dialog').textContent = tr('close');
    dialog.showModal();
    $('share-value').focus();
    $('share-value').select();
  }
  function fallback() { return { copied: () => notify(tr('copied')), manual: manualCopy }; }
  function copy(text) { return SocialShare.copy(text, fallback()); }
  function filename(winner) { return `gamebites-chat-${winner}-${state.seed}.png`; }
  function share(winner) {
    return SocialShare.share({title:tr('title'),text:shareText(winner),url:canShareLink()?shareLink(winner):'',card:()=>resultCanvas(winner),filename:filename(winner)},fallback());
  }
  function wrapLines(ctx, text, maxWidth) {
    const lines = [];
    let line = '';
    for (const word of text.split(/\s+/)) {
      const next = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(next).width > maxWidth) { lines.push(line); line = word; }
      else line = next;
    }
    if (line) lines.push(line);
    return lines;
  }
  function drawWrapped(ctx, text, y, width, lineHeight) {
    for (const line of wrapLines(ctx, text, width)) { ctx.fillText(line, 540, y); y += lineHeight; }
    return y;
  }
  function resultCanvas(winner) {
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = 1080;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');
      const bg = { ghost: '#dfc9ff', detective: '#bce7ff', meme: '#ffd448', chaos: '#ffb0d0' };
      ctx.fillStyle = '#f9edff'; ctx.fillRect(0, 0, 1080, 1080);
      ctx.fillStyle = bg[winner]; ctx.fillRect(48, 48, 984, 984); ctx.strokeStyle = '#24124a'; ctx.lineWidth = 4; ctx.strokeRect(48, 48, 984, 984);
      ctx.fillStyle = '#24124a'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.font = '700 27px system-ui, sans-serif'; ctx.fillText(tr('resultLabel'), 540, 111);
      ctx.font = '150px system-ui, "Apple Color Emoji", "Segoe UI Emoji", sans-serif'; ctx.fillText(roles[winner].icon, 540, 190);
      ctx.font = '900 76px system-ui, sans-serif';
      let y = drawWrapped(ctx, name(winner), 385, 870, 90);
      ctx.font = '600 38px system-ui, sans-serif';
      y = drawWrapped(ctx, roles[winner].line[state.lang], y + 33, 810, 50);
      ctx.fillStyle = '#24124a'; ctx.font = '400 30px system-ui, sans-serif';
      const bottom = drawWrapped(ctx, roles[winner].description[state.lang], Math.max(y + 40, 615), 800, 42);
      ctx.fillStyle = '#24124a'; ctx.font = '500 27px system-ui, sans-serif';
      drawWrapped(ctx, tr('title'), Math.max(bottom + 20, 842), 840, 35);
      ctx.fillStyle = '#24124a'; ctx.font = 'bold 34px system-ui, sans-serif'; ctx.fillText('GameBites', 540, 940);
      return canvas;
  }
  async function saveImage(winner) {
    try { await SocialShare.save(()=>resultCanvas(winner),filename(winner)); }
    catch (_) { notify(tr('imageError')); }
  }
  function newRound() {
    const previous = state.seed;
    do { state.seed = G.randomSeed(); } while (state.seed === previous);
    state.from = null;
    round = G.generate(state.seed);
    reset();
  }
  function reset() { state.screen = 'intro'; state.step = 0; state.answers = []; updateURL(); render(true); }
  function showResult() {
    const result = G.score(state.answers);
    const winner = result.winner;
    const panel = el('section', 'panel result-panel');
    const art = el('div', 'result-art'); art.dataset.role = winner;
    const icon = el('span', 'result-icon', roles[winner].icon); icon.setAttribute('aria-hidden', 'true');
    art.append(el('p', 'eyebrow', tr('resultLabel')), icon, heading('h1', name(winner)), el('p', 'result-line', roles[winner].line[state.lang]));
    panel.append(art, el('p', 'result-description', roles[winner].description[state.lang]));
    if (result.tied.length) panel.append(el('p', 'tie', `${tr('tied')} ${result.tied.map(name).join(' / ')}`));
    const scores = el('div', 'score-bars');
    for (const role of G.roles) {
      const count = result.counts[role];
      const item = el('div', 'score-item');
      item.setAttribute('aria-label', `${name(role)}: ${count} / ${G.roundLength}`);
      item.title = `${name(role)}: ${count} / ${G.roundLength}`;
      const track = el('div', 'score-track'), fill = el('span');
      fill.style.width = `${count / G.roundLength * 100}%`; track.append(fill);
      const symbol = el('span', 'score-icon', roles[role].icon); symbol.setAttribute('aria-hidden', 'true');
      item.append(symbol, track, el('span', '', `${count} / ${G.roundLength}`)); scores.append(item);
    }
    panel.append(scores);
    const actions = el('div', 'actions');
    actions.append(button(tr('share') + '  ↗', 'button primary', () => share(winner)));
    if(canShareLink()) actions.append(button(tr('challenge'), 'button secondary', () => copy(shareLink(winner))));
    actions.append(button(tr('download'), 'button secondary', () => saveImage(winner)));
    const links = el('div', 'text-actions');
    links.append(button(tr('retry'), '', reset), button(tr('newRound'), '', newRound));
    panel.append(actions, links); root.append(panel);
  }
  function render(focus = false) {
    document.documentElement.lang = state.lang;
    document.title = tr('title') + ' · GameBites';
    $('languages').setAttribute('aria-label', tr('language'));
    for (const node of $('languages').querySelectorAll('button')) node.setAttribute('aria-pressed', String(node.dataset.lang === state.lang));
    $('brand').href = 'index.html?lang=' + state.lang;
    $('brand').setAttribute('aria-label', {en:'All games',lv:'Visas spēles',ru:'Все игры'}[state.lang]);
    root.replaceChildren();
    if (state.screen === 'intro') showIntro();
    else if (state.screen === 'question') showQuestion();
    else showResult();
    if (focus) {
      $('screen-title').focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }
  $('languages').addEventListener('click', event => {
    const lang = event.target.closest('button')?.dataset.lang;
    if (!languages.includes(lang) || lang === state.lang) return;
    state.lang = lang; $('toast').hidden = true; updateURL(); render();
  });
  $('brand').addEventListener('click', event => {
    if (document.documentElement.hasAttribute('data-standalone')) { event.preventDefault(); reset(); }
  });
  $('close-dialog').addEventListener('click', () => $('share-dialog').close());
  updateURL(); render();
})();
