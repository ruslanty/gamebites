'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const root = path.resolve(__dirname, '..');
const games = ['chat', 'friend', 'dilemma', 'survival', 'compatibility', 'emoji', 'reflex', 'memory'];
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

test('all nine pages expose static titles and descriptions and load existing local assets', () => {
  for (const name of ['index', ...games]) {
    const html = read(`${name}.html`);
    assert.match(html, /<title>[^<]+<\/title>/, name);
    assert.match(html, /<meta name="description" content="[^"]+">/, name);
    assert.match(html, /<main\b[^>]*>[\s\S]*?<h1\b[^>]*>[^<]+<\/h1>[\s\S]*?<\/main>/, name);
    for (const match of html.matchAll(/<(?:script|link)\b[^>]*\b(?:src|href)="([^"]+)"/g)) {
      if (match[0].includes('rel="canonical"')) continue; // SEO metadata, not a loaded asset
      assert.ok(!/^(?:https?:)?\/\//.test(match[1]), `${name}: remote runtime asset`);
      assert.ok(fs.existsSync(path.join(root, match[1])), `${name}: ${match[1]}`);
    }
    if (name !== 'index') assert.match(html, /<textarea\b[^>]*aria-labelledby="dialog-title"/, name);
  }
});

test('catalog links are available without JavaScript', () => {
  const main = read('index.html').match(/<main\b[^>]*>[\s\S]*?<\/main>/)[0];
  for (const name of games) assert.ok(main.includes(`href="${name}.html"`), name);
});


test('catalog colors are unique and keyed to game identity', () => {
  const css = read('src/styles.css');
  const colors = games.map(game => {
    const match = css.match(new RegExp('\\.catalog-card\\[data-game=' + game + '\\]\\s*\\{background:(#[0-9a-f]{6});\\}', 'i'));
    assert.ok(match, game + ': missing card color');
    return match[1].toLowerCase();
  });
  assert.equal(new Set(colors).size, games.length);
  assert.doesNotMatch(css, /\.catalog-card:nth-child/);
});

test('GameBites brand and chat question count are consistent',()=>{
  for(const name of ['index', ...games]){
    const html=read(`${name}.html`);assert.match(html,/property="og:site_name" content="GameBites"/);assert.match(html,/Game<span class="brand-dot">Bites<\/span>/);assert.match(html,/<title>[^<]*GameBites<\/title>/);
  }
  const content=read('src/content.js');assert.match(content,/meta: t\('7 situations', '7 situācijas', '7 ситуаций'\)/);assert.doesNotMatch(content,/about 1 minute|aptuveni 1 minūte|около минуты/);
});
