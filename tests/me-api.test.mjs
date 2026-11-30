// El portafolio como API: /v1/me.json existe y es exactamente lo que muestra la terminal.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const page = (lang) => readFileSync(`${dist}${lang}/index.html`, 'utf8');

const decode = (s) =>
  s
    .replace(/&quot;|&#34;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&amp;|&#38;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

test('/v1/me.json existe, es JSON válido y dice lo que el sitio ya dice', () => {
  const file = `${dist}v1/me.json`;
  assert.ok(existsSync(file), 'falta dist/v1/me.json');
  const me = JSON.parse(readFileSync(file, 'utf8'));
  assert.equal(me.name, 'Alejandro Alamar');
  assert.equal(me.role, 'Backend Engineer');
  assert.deepEqual(me.stack, ['Go', 'PostgreSQL', 'Docker']);
  assert.deepEqual(me.open_to, ['freelance projects']);
});

test('no se ofrece contrato ni se dice que busca empleo', () => {
  const text = readFileSync(`${dist}v1/me.json`, 'utf8');
  assert.doesNotMatch(text, /contract|contrato|hiring|job|empleo|available/i);
});

for (const lang of ['es', 'en']) {
  test(`/${lang}/ la terminal muestra el mismo JSON que sirve /v1/me.json`, () => {
    const html = page(lang);
    const pre = html.match(/<pre class="terminal"[^>]*>([\s\S]*?)<\/pre>/);
    assert.ok(pre, 'no se encontró la terminal');
    const shown = decode(pre[1]);
    const file = readFileSync(`${dist}v1/me.json`, 'utf8').trimEnd();
    assert.ok(shown.includes(file), 'el JSON de la terminal debe ser idéntico al archivo');
    assert.match(shown, /^\$ curl /, 'la terminal empieza con el comando curl');
    assert.match(shown, /\/v1\/me\.json/, 'el comando apunta al archivo real');
  });

  test(`/${lang}/ la terminal ya no muestra salidas de pruebas inventadas`, () => {
    const html = page(lang);
    assert.doesNotMatch(html, /go test|0\.412s|0\.127s|PASS/);
  });
}
