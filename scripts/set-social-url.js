// Run once when the public site address changes; no build step is needed.
'use strict';
const fs = require('node:fs');
const path = require('node:path');

function setSocialUrl(value, root = path.resolve(__dirname, '..')) {
  const base = new URL(value);
  if (base.protocol !== 'https:' || base.username || base.password || base.search || base.hash) {
    throw new Error('Use a public HTTPS site URL without credentials, query or fragment.');
  }
  base.pathname = base.pathname.replace(/\/+$/, '') + '/';
  const changes = [], canonicalUrls = [];
  for (const file of fs.readdirSync(root).filter(name => name.endsWith('.html')).sort()) {
    const filename = path.join(root, file);
    const html = fs.readFileSync(filename, 'utf8');
    if (!html.includes('property="og:image"')) continue;
    const image = 'og/' + path.basename(file, '.html') + '.png';
    if (!fs.existsSync(path.join(root, image))) throw new Error('Missing ' + image);
    const url = new URL(image, base).href.replace(/&/g, '&amp;');
    let count = 0;
    const updated = html.replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]+(">)/g,
      (_, start, end) => { count++; return start + url + end; });
    if (count !== 2) throw new Error('Expected two social image tags in ' + file);
    const canonical = new URL(file === 'index.html' ? '' : file, base).href.replace(/&/g, '&amp;');
    const tag = `  <link rel="canonical" href="${canonical}">`;
    const canonicalPattern = /^  <link rel="canonical" href="[^"]+">$/m;
    const page = canonicalPattern.test(updated) ? updated.replace(canonicalPattern, () => tag) : updated.replace('</head>', tag + '\n</head>');
    changes.push([filename, page]);
    canonicalUrls.push(canonical);
  }
  if (!changes.length) throw new Error('No social preview pages found.');
  for (const [filename, html] of changes) fs.writeFileSync(filename, html);
  fs.writeFileSync(path.join(root, 'sitemap.xml'), ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...canonicalUrls.map(url => `  <url><loc>${url}</loc></url>`), '</urlset>', ''].join('\n'));
  return changes.length;
}

module.exports = { setSocialUrl };
if (require.main === module) {
  try {
    if (!process.argv[2]) throw new Error('Usage: node scripts/set-social-url.js https://example.github.io/project/');
    console.log(`Updated ${setSocialUrl(process.argv[2])} pages and sitemap.`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
