// Despliegue y descubrimiento: robots, sitemap, cabeceras, canonical/hreflang, Open Graph y JSON-LD.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = `${root}dist/`;
const read = (p) => readFileSync(`${dist}${p}`, 'utf8');
const page = (lang) => read(`${lang}/index.html`);
const SITE = 'https://alejaam-dev.pages.dev';

test('robots.txt permite el rastreo y declara el sitemap', () => {
  const robots = read('robots.txt');
  assert.match(robots, /^User-agent: \*$/m);
  assert.match(robots, /^Allow: \/$/m);
  assert.match(robots, new RegExp(`^Sitemap: ${SITE}/sitemap-index\\.xml$`, 'm'));
  assert.doesNotMatch(robots, /^Disallow:\s*\/\s*$/m, 'no se bloquea ningún rastreador');
});

test('el sitemap lista /es/ y /en/ enlazados por hreflang, y nada más', () => {
  assert.ok(existsSync(`${dist}sitemap-index.xml`), 'falta sitemap-index.xml');
  const map = read('sitemap-0.xml');
  const locs = [...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort();
  assert.deepEqual(locs, [`${SITE}/en/`, `${SITE}/es/`]);
  for (const lang of ['es', 'en']) {
    assert.match(map, new RegExp(`hreflang="${lang}-[A-Z]{2}"[^>]*href="${SITE}/${lang}/"`));
  }
  assert.doesNotMatch(map, /me\.json/);
});

test('_redirects manda la raíz a /es/ con una redirección HTTP', () => {
  assert.match(read('_redirects'), /^\/\s+\/es\/\s+302\s*$/m);
});

test('_headers: seguridad básica y caché de estáticos', () => {
  const h = read('_headers');
  assert.match(h, /X-Content-Type-Options:\s*nosniff/);
  assert.match(h, /Referrer-Policy:\s*strict-origin-when-cross-origin/);
  assert.match(h, /Content-Security-Policy:[^\n]*frame-ancestors 'none'/);
  assert.match(h, /Content-Security-Policy:[^\n]*script-src 'self'(?:;|\s*$)/m);
  assert.match(h, /\/_astro\/\*[\s\S]*?Cache-Control:[^\n]*immutable/);
  assert.match(h, /\/fonts\/\*[\s\S]*?Cache-Control:[^\n]*immutable/);
});

for (const lang of ['es', 'en']) {
  test(`/${lang}/ no tiene scripts inline ejecutables (la CSP usa script-src 'self')`, () => {
    const inline = [...page(lang).matchAll(/<script\b([^>]*)>/g)].filter(
      ([, attrs]) => !/\bsrc=/.test(attrs) && !/type="application\/ld\+json"/.test(attrs),
    );
    assert.equal(inline.length, 0, 'un script inline rompería la CSP');
  });

  test(`/${lang}/ canonical y hreflang absolutos, con x-default a /es/`, () => {
    const html = page(lang);
    assert.match(html, new RegExp(`<link rel="canonical" href="${SITE}/${lang}/"`));
    assert.match(html, new RegExp(`<link rel="alternate" hreflang="es" href="${SITE}/es/"`));
    assert.match(html, new RegExp(`<link rel="alternate" hreflang="en" href="${SITE}/en/"`));
    assert.match(html, new RegExp(`<link rel="alternate" hreflang="x-default" href="${SITE}/es/"`));
  });

  test(`/${lang}/ Open Graph y Twitter card completos`, () => {
    const html = page(lang);
    const og = (p) => html.match(new RegExp(`<meta property="${p}" content="([^"]*)"`))?.[1];
    assert.ok(og('og:title'));
    assert.ok(og('og:description'));
    assert.equal(og('og:type'), 'website');
    assert.equal(og('og:url'), `${SITE}/${lang}/`);
    assert.equal(og('og:site_name'), 'Alejandro Alamar');
    assert.equal(og('og:locale'), lang === 'es' ? 'es_MX' : 'en_US');
    assert.equal(og('og:locale:alternate'), lang === 'es' ? 'en_US' : 'es_MX');
    assert.equal(og('og:image'), `${SITE}/og.png`);
    assert.equal(og('og:image:width'), '1200');
    assert.equal(og('og:image:height'), '630');
    assert.ok(og('og:image:alt'));
    assert.match(html, /<meta name="twitter:card" content="summary_large_image"/);
  });

  test(`/${lang}/ JSON-LD: Person, ProfilePage y WebSite coherentes, sin empleador ni disponibilidad`, () => {
    const html = page(lang);
    const raw = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    assert.ok(raw, 'falta el JSON-LD');
    const data = JSON.parse(raw);
    const graph = data['@graph'];
    const byType = (t) => graph.find((n) => n['@type'] === t);
    const person = byType('Person');
    assert.equal(person.name, 'Alejandro Alamar');
    assert.equal(person.jobTitle, 'Backend Engineer');
    assert.equal(person.url, `${SITE}/${lang}/`);
    assert.deepEqual(person.sameAs, [
      'https://www.linkedin.com/in/alejandro-alamar',
      'https://github.com/alejaam',
    ]);
    assert.deepEqual(person.knowsAbout, ['Go', 'PostgreSQL', 'Docker']);
    const profile = byType('ProfilePage');
    assert.equal(profile.mainEntity['@id'], person['@id']);
    assert.equal(profile.inLanguage, lang);
    assert.equal(profile.url, `${SITE}/${lang}/`);
    assert.ok(byType('WebSite'));
    assert.doesNotMatch(raw, /worksFor|Javier|available|hire|contract|contrato|empleo|freelance/i);
  });
}

test('og.png existe y mide 1200 × 630', () => {
  const file = `${dist}og.png`;
  assert.ok(existsSync(file), 'falta og.png');
  const buf = readFileSync(file);
  assert.equal(buf.subarray(1, 4).toString('latin1'), 'PNG');
  assert.equal(buf.readUInt32BE(16), 1200);
  assert.equal(buf.readUInt32BE(20), 630);
});

test('.node-version fija una versión de Node compatible con el proyecto', () => {
  const v = readFileSync(`${root}.node-version`, 'utf8').trim();
  assert.match(v, /^\d+(?:\.\d+){0,2}$/);
  const engines = JSON.parse(readFileSync(`${root}package.json`, 'utf8')).engines.node;
  const min = Number(engines.match(/>=(\d+)/)[1]);
  assert.ok(Number(v.split('.')[0]) >= min, `Node ${v} no cumple engines ${engines}`);
});
