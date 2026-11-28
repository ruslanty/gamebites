'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { setSocialUrl } = require('../scripts/set-social-url');
const root = path.resolve(__dirname, '..');
const pages = fs.readdirSync(root).filter(file => file.endsWith('.html') &&
  fs.readFileSync(path.join(root, file), 'utf8').includes('property="og:type"'));
const read = (file, dir = root) => fs.readFileSync(path.join(dir, file), 'utf8');
const meta = (html, key) => html.match(new RegExp(`<meta (?:property|name)="${key}" content="([^"]+)">`))?.[1];

test('each catalog/game page has complete matching static preview metadata and a 1200x630 PNG', () => {
  assert.ok(pages.includes('index.html'));
  assert.ok(pages.length >= 5);
  const seen = new Set(), canonicals = [];
  for (const page of pages) {
    const head = read(page).split('</head>')[0];
    for (const key of ['og:title', 'og:description', 'og:image', 'og:image:alt', 'twitter:title', 'twitter:description', 'twitter:image:alt']) {
      assert.ok(meta(head, key), page + ': ' + key);
    }
    assert.equal(meta(head, 'og:image:type'), 'image/png');
    assert.equal(meta(head, 'og:image:width'), '1200');
    assert.equal(meta(head, 'og:image:height'), '630');
    assert.equal(meta(head, 'twitter:card'), 'summary_large_image');
    const url = new URL(meta(head, 'og:image'));
    const image = 'og/' + path.basename(page, '.html') + '.png';
    assert.equal(url.protocol, 'https:');
    assert.ok(url.pathname.endsWith('/' + image));
    assert.equal(meta(head, 'twitter:image'), url.href);
    assert.equal(meta(head, 'og:url'), undefined); // do not force a seedless social URL
    const canonical = head.match(/<link rel="canonical" href="([^"]+)">/)?.[1];
    assert.equal(canonical, new URL(page === 'index.html' ? '../' : '../' + page, url).href);
    canonicals.push(canonical);
    const data = fs.readFileSync(path.join(root, image));
    assert.equal(data.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(data.subarray(12, 16).toString(), 'IHDR');
    assert.equal(data.readUInt32BE(16), 1200);
    assert.equal(data.readUInt32BE(20), 630);
    assert.ok(!seen.has(url.href));
    seen.add(url.href);
  }
  const sitemap = read('sitemap.xml');
  assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]).sort(), canonicals.sort());
});

test('deployment URL migration updates image and canonical URLs and sitemap, including nested site paths', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gamebites-social-'));
  try {
    fs.cpSync(path.join(root, 'og'), path.join(dir, 'og'), { recursive: true });
    for (const page of pages) fs.copyFileSync(path.join(root, page), path.join(dir, page));
    fs.writeFileSync(path.join(dir, 'unrelated.html'), '<html></html>');
    assert.equal(setSocialUrl('https://example.com/new/games', dir), pages.length);
    for (const page of pages) {
      const old = read(page), updated = read(page, dir);
      const image = 'https://example.com/new/games/og/' + path.basename(page, '.html') + '.png';
      assert.equal(meta(updated, 'og:image'), image);
      assert.equal(meta(updated, 'twitter:image'), image);
      const canonical = new URL(page === 'index.html' ? '' : page, 'https://example.com/new/games/').href;
      assert.ok(updated.includes(`<link rel="canonical" href="${canonical}">`));
      assert.ok(read('sitemap.xml', dir).includes(`<loc>${canonical}</loc>`));
      const strip = text => text.replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]+(">)/g, '$1$2').replace(/(<link rel="canonical" href=")[^"]+(">)/g, '$1$2');
      assert.equal(strip(updated), strip(old));
    }
    assert.equal(read('unrelated.html', dir), '<html></html>');
    assert.throws(() => setSocialUrl('http://example.com/', dir), /HTTPS/);
    assert.throws(() => setSocialUrl('https://example.com/?seed=abc', dir), /query/);
    assert.throws(() => setSocialUrl('https://example.com/#a', dir), /fragment/);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
