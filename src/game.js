/* Pure deterministic generator. Locale is deliberately not an RNG input. */
(function (root) {
  'use strict';
  const content = typeof module === 'object' && module.exports ? require('./content.js') : root.ChatContent;
  const roles = Object.keys(content.roles);
  const version = 1;
  const roundLength = 7;
  function normalizeSeed(seed) {
    return typeof seed === 'string' && /^[0-9a-f]{8}$/i.test(seed) ? seed.toLowerCase() : null;
  }
  function randomSeed() {
    const n = new Uint32Array(1);
    globalThis.crypto.getRandomValues(n);
    return n[0].toString(16).padStart(8, '0');
  }
  // Mulberry32; 32-bit arithmetic keeps results identical across browsers.
  function rng(seed) {
    let state = parseInt(seed, 16) >>> 0;
    return () => {
      state = (state + 0x6D2B79F5) >>> 0;
      let t = Math.imul(state ^ (state >>> 15), state | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const index = (list, random) => Math.floor(random() * list.length);
  function shuffle(list, random) {
    const result = [...list];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
  function generate(seed) {
    seed = normalizeSeed(seed);
    if (!seed) throw new TypeError('Expected an eight-digit hexadecimal seed');
    const random = rng(seed);
    return shuffle(content.scenes, random).slice(0, roundLength).map(scene => ({
      id: scene.id,
      opening: index(scene.openings, random),
      twist: index(scene.twists, random),
      params: Object.fromEntries(Object.entries(scene.params).map(([key, values]) => [key, values[index(values, random)]])),
      options: shuffle(roles, random).map(role => ({ role, action: index(scene.reactions[role].actions, random), tail: random() < 0.4 }))
    }));
  }
  function format(template, params) {
    return template.replace(/\{(\w+)\}/g, (_, key) => {
      if (!Object.hasOwn(params, key)) throw new Error(`Missing parameter: ${key}`);
      return String(params[key]);
    }).trim();
  }
  function localize(question, lang) {
    if (!content.languages.includes(lang)) throw new Error('Unsupported language');
    const scene = content.scenes.find(s => s.id === question.id);
    const translate = fragment => format(fragment[lang], question.params);
    return {
      id: question.id,
      text: `${translate(scene.openings[question.opening])} ${translate(scene.twists[question.twist])}`,
      options: question.options.map(option => {
        const reaction = scene.reactions[option.role];
        return { role: option.role, text: [translate(reaction.actions[option.action]), option.tail ? translate(reaction.tail) : ''].filter(Boolean).join(' ') };
      })
    };
  }
  function score(answers) {
    if (!Array.isArray(answers) || answers.length !== roundLength || answers.some(a => !roles.includes(a))) throw new TypeError('Expected seven valid answers');
    const counts = Object.fromEntries(roles.map(role => [role, 0]));
    for (const answer of answers) counts[answer]++;
    const highest = Math.max(...Object.values(counts));
    const tied = roles.filter(role => counts[role] === highest);
    // If tied, the most recent selection among the leaders decides the headline;
    // the result explicitly shows any equally strong alternative.
    const winner = [...answers].reverse().find(role => tied.includes(role));
    return { winner, tied: tied.filter(role => role !== winner), counts };
  }
  function parseLink(url, fallbackLang = 'en') {
    const p = new URL(url).searchParams;
    const lang = content.languages.includes(p.get('lang')) ? p.get('lang') : content.languages.includes(fallbackLang) ? fallbackLang : 'en';
    const compatible = !p.has('v') || p.get('v') === String(version);
    const seed = compatible ? normalizeSeed(p.get('seed')) : null;
    return { lang, seed, from: seed && roles.includes(p.get('from')) ? p.get('from') : null };
  }
  function buildLink(url, seed, lang, from = null) {
    if (!normalizeSeed(seed) || !content.languages.includes(lang)) throw new TypeError('Invalid link state');
    const result = new URL(url);
    result.search = '';
    result.hash = '';
    result.searchParams.set('v', String(version));
    result.searchParams.set('seed', normalizeSeed(seed));
    result.searchParams.set('lang', lang);
    if (roles.includes(from)) result.searchParams.set('from', from);
    return result.href;
  }
  const api = { version, roundLength, roles, normalizeSeed, randomSeed, generate, localize, score, parseLink, buildLink, format, rng, shuffle };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ChatGame = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
