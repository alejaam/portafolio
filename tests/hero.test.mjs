// Pruebas del hero sobre el sitio compilado en dist/.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const page = (lang) => readFileSync(`${dist}${lang}/index.html`, 'utf8');

/** Contenido de la celda del hero: desde su <section> hasta el cierre. */
function hero(html) {
  const m = html.match(/<section class="cell cell--hero"[\s\S]*?<\/section>/);
  assert.ok(m, 'no se encontró el hero');
  return m[0];
}

const COPY = {
  es: {
    label: 'Backend Engineer · Go',
    value:
      'Entiendo el problema antes de proponer una solución, y entrego algo que funciona primero para ir mejorándolo después.',
    support:
      'Más de cinco años construyendo y manteniendo sistemas de alta demanda en Mercado Libre, hoy como Software Engineer.',
    buttons: ['GitHub', 'LinkedIn', 'Contacto'],
  },
  en: {
    label: 'Backend Engineer · Go',
    value:
      'I understand the problem before proposing a solution, then ship something that works first so we can improve it after.',
    support:
      'Five-plus years building and maintaining high-demand systems at Mercado Libre, currently a Software Engineer.',
    buttons: ['GitHub', 'LinkedIn', 'Contact'],
  },
};

for (const lang of ['es', 'en']) {
  test(`/${lang}/ hero: nombre, etiqueta, propuesta de valor y apoyo`, () => {
    const h = hero(page(lang));
    assert.match(h, /<h1[^>]*>Alejandro Alamar<\/h1>/);
    assert.ok(h.includes(COPY[lang].label), 'etiqueta');
    assert.ok(h.includes(COPY[lang].value), 'propuesta de valor');
    assert.ok(h.includes(COPY[lang].support), 'línea de apoyo');
  });

  test(`/${lang}/ hero: botones a GitHub, LinkedIn y correo, sin CV hasta que exista`, () => {
    const h = hero(page(lang));
    const actions = h.match(/<ul class="hero__actions"[\s\S]*?<\/ul>/);
    assert.ok(actions, 'no se encontró la lista de botones');
    const links = [...actions[0].matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => [
      m[1],
      m[2].replace(/<[^>]+>/g, '').trim(),
    ]);
    assert.deepEqual(links, [
      ['https://github.com/alejaam', COPY[lang].buttons[0]],
      ['https://www.linkedin.com/in/alejandro-alamar', COPY[lang].buttons[1]],
      ['mailto:ale.jaam21@gmail.com', COPY[lang].buttons[2]],
    ]);
  });

  test(`/${lang}/ usa "Alejandro Alamar" y "Mercado Libre", sin "Javier" ni "MELI"`, () => {
    const html = page(lang);
    assert.doesNotMatch(html, /Javier/);
    assert.doesNotMatch(html, /\bMELI\b/);
    assert.match(html, /<title>Alejandro Alamar · /);
  });

  test(`/${lang}/ el hero no usa frases de relleno`, () => {
    const h = hero(page(lang));
    assert.doesNotMatch(h, /millones|millions|pasi[oó]n|passion|perfecci[oó]n|perfect(?!ly)/i);
  });
}
