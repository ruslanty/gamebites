const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('../src/content.js');
const G = require('../src/game.js');
const seed = 'b00b1e55';
const locales = C.languages;
const values = Object.keys(C.roles);
const seeds = Array.from({ length: 10000 }, (_, i) => ((i * 2654435761) >>> 0).toString(16).padStart(8, '0'));
test('catalog: unique families, complete EN/LV/RU fragments and valid parameter tokens', () => {
  assert.equal(new Set(C.scenes.map(s => s.id)).size, C.scenes.length);
  assert.ok(C.scenes.length >= G.roundLength);
  const check = (frag, params = {}) => {
    for (const lang of locales) {
      assert.equal(typeof frag[lang], 'string');
      assert.ok(frag[lang].trim().length);
      assert.equal(frag[lang], frag[lang].trim());
      assert.doesNotThrow(() => G.format(frag[lang], params));
    }
  };
  for (const scene of C.scenes) {
    assert.deepEqual(Object.keys(scene.reactions).sort(), [...values].sort());
    const params = Object.fromEntries(Object.entries(scene.params).map(([k, v]) => [k, v[0]]));
    for (const frag of [...scene.openings, ...scene.twists]) check(frag, params);
    for (const r of Object.values(scene.reactions)) for (const frag of [...r.actions, r.tail]) check(frag, params);
  }
  for (const r of Object.values(C.roles)) for (const frag of [r.name, r.line, r.description]) check(frag);
  for (const [k, frag] of Object.entries(C.ui)) check(frag, k === 'shareText' ? { name: 'X' } : {});
});
test('same seed is reproducible; different seeds produce different rounds', () => {
  assert.deepEqual(G.generate(seed), G.generate(seed.toUpperCase()));
  assert.notDeepEqual(G.generate(seed), G.generate('00000000'));
  assert.throws(() => G.generate('bad'));
});
test('10,000 rounds: seven distinct families, four unique archetypes, no unfilled slots in 210,000 translated questions', () => {
  const layouts = new Set();
  const sceneCounts = Object.fromEntries(C.scenes.map(s => [s.id, 0]));
  const letterCounts = Object.fromEntries(values.map(r => [r, [0, 0, 0, 0]]));
  for (const s of seeds) {
    const round = G.generate(s);
    layouts.add(JSON.stringify(round));
    assert.equal(round.length, 7);
    assert.equal(new Set(round.map(q => q.id)).size, 7);
    for (const q of round) {
      sceneCounts[q.id]++;
      assert.deepEqual(q.options.map(o => o.role).sort(), [...values].sort());
      q.options.forEach((o, i) => letterCounts[o.role][i]++);
      for (const lang of locales) {
        const local = G.localize(q, lang);
        assert.deepEqual(local.options.map(o => o.role), q.options.map(o => o.role));
        assert.equal(new Set(local.options.map(o => o.text)).size, 4);
        for (const str of [local.text, ...local.options.map(o => o.text)]) {
          assert.ok(str.length > 5 && str.length < 400);
          assert.ok(!/[{}]|\bundefined\b|\s{2,}/.test(str), `${lang}: ${str}`);
        }
      }
    }
  }
  assert.equal(layouts.size, seeds.length);
  for (const n of Object.values(sceneCounts)) assert.ok(Math.abs(n - 70000 / 12) < 350);
  for (const counts of Object.values(letterCounts)) for (const n of counts) assert.ok(Math.abs(n - 17500) < 700);
});
test('all possible fragment combinations in every locale can be assembled without unresolved tokens or duplicate answers', () => {
  let n = 0;
  for (const scene of C.scenes) {
    const variants = Object.entries(scene.params).reduce((acc, [key, list]) => acc.flatMap(p => list.map(value => ({ ...p, [key]: value }))), [{}]);
    for (const params of variants) for (let opening = 0; opening < scene.openings.length; opening++) for (let twist = 0; twist < scene.twists.length; twist++) {
      for (const lang of locales) for (let mask = 0; mask < 256; mask++) {
        const options = values.map((role, i) => ({role, action: (mask >> (2*i)) & 1, tail: Boolean((mask >> (2*i+1)) & 1)}));
        const q = G.localize({id: scene.id, opening, twist, params, options}, lang);
        assert.equal(new Set(q.options.map(o => o.text)).size, 4);
        assert.ok(!/[{}]|\s{2,}/.test(q.text + ' ' + q.options.map(o => o.text).join(' ')));
        n++;
      }
    }
  }
  console.log(`Checked ${n.toLocaleString('en-US')} localized scene/response combinations (canonical option order).`);
});
test('scoring: every archetype reachable; all 16,384 answer paths yield correct winners; ties visible', () => {
  for (let mask = 0; mask < 4 ** 7; mask++) {
    const answers = Array.from({ length: 7 }, (_, i) => values[(mask >> (i * 2)) & 3]);
    const r = G.score(answers);
    assert.equal(Object.values(r.counts).reduce((a, b) => a + b), 7);
    assert.equal(r.counts[r.winner], Math.max(...Object.values(r.counts)));
    assert.deepEqual(r.tied, values.filter(v => v !== r.winner && r.counts[v] === r.counts[r.winner]));
    if (new Set(answers).size === 1) assert.equal(r.winner, answers[0]);
  }
  assert.throws(() => G.score([]));
  assert.throws(() => G.score(Array(7).fill('unknown')));
  assert.deepEqual(G.score(['ghost','meme','ghost','meme','ghost','meme','chaos']).tied, ['ghost']);
});
test('share links preserve GitHub Pages path, seed, language and friend persona; invalid params are ignored', () => {
  const base = 'https://example.github.io/gamebites/chat.html?old=1#test';
  const url = G.buildLink(base, seed, 'lv', 'ghost');
  assert.equal(new URL(url).pathname, '/gamebites/chat.html');
  assert.deepEqual(G.parseLink(url), { lang: 'lv', seed, from: 'ghost' });
  assert.deepEqual(G.parseLink(base + '&lang=ru', 'ru'), { lang: 'ru', seed: null, from: null });
  assert.deepEqual(G.parseLink('https://example.com/?seed=bad&lang=xx&from=ghost'), {lang: 'en', seed: null, from: null});
  assert.equal(G.parseLink('https://example.com/?seed=b00b1e55&v=2&from=ghost').seed, null);
  assert.equal(G.parseLink('https://example.com/?seed=b00b1e55&from=unknown').from, null);
});
