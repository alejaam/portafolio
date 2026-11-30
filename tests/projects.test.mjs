// Pruebas de la sección de proyectos (carrusel + pop-ups) sobre dist/.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const page = (lang) => readFileSync(`${dist}${lang}/index.html`, 'utf8');

const SLUGS = ['micha', 'devagentx', 'twitch-gpt-bot'];

/** Cada <dialog id="project-..."> como { id, html }. */
function dialogs(html) {
  return [...html.matchAll(/<dialog\b[^>]*\bid="(project-[^"]+)"[^>]*>([\s\S]*?)<\/dialog>/g)].map(
    ([, id, body]) => ({ id, html: body }),
  );
}

for (const lang of ['es', 'en']) {
  test(`/${lang}/ el carrusel tiene una tarjeta por proyecto, en orden`, () => {
    const html = page(lang);
    const carousel = html.match(/<ul class="carousel"[\s\S]*?<\/ul>/);
    assert.ok(carousel, 'no se encontró el carrusel');
    const targets = [...carousel[0].matchAll(/<button\b[^>]*\bdata-dialog="(project-[^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(targets, SLUGS.map((s) => `project-${s}`));
  });

  test(`/${lang}/ cada tarjeta abre un <dialog> con decisiones de diseño y botón de cierre`, () => {
    const found = dialogs(page(lang));
    assert.deepEqual(found.map((d) => d.id), SLUGS.map((s) => `project-${s}`));
    for (const d of found) {
      assert.match(d.html, /<h3\b/, `${d.id}: falta el nombre`);
      const items = d.html.match(/<ul class="decisions"[\s\S]*?<\/ul>/);
      assert.ok(items, `${d.id}: faltan las decisiones de diseño`);
      assert.ok([...items[0].matchAll(/<li\b/g)].length >= 3, `${d.id}: al menos tres decisiones`);
      assert.match(d.html, /<button\b[^>]*data-close/, `${d.id}: falta el botón de cierre`);
    }
  });

  test(`/${lang}/ micha y twitch-gpt-bot enlazan su código; devagentx no (repo privado)`, () => {
    const byId = Object.fromEntries(dialogs(page(lang)).map((d) => [d.id, d.html]));
    assert.match(byId['project-micha'], /href="https:\/\/github\.com\/alejaam\/micha"/);
    assert.match(byId['project-twitch-gpt-bot'], /href="https:\/\/github\.com\/alejaam\/twitch-gpt-bot"/);
    assert.doesNotMatch(byId['project-devagentx'], /github\.com\/alejaam\/devagentx/);
  });

  test(`/${lang}/ solo twitch-gpt-bot, sin captura, muestra un placeholder`, () => {
    const html = page(lang);
    const n = [...html.matchAll(/class="project__image project__image--placeholder"/g)].length;
    assert.equal(n, 2, 'tarjeta y pop-up de twitch-gpt-bot');
    for (const f of ['devagentx-tablero', 'micha-saldos']) {
      assert.match(html, new RegExp(`<img[^>]*src="/projects/${f}\\.webp"[^>]*alt="[^"]+"`));
    }
  });

  test(`/${lang}/ no menciona costos ni nombres de herramientas de agentes`, () => {
    // Se ignoran los SVG: sus trazados son números y podrían coincidir por azar.
    const html = page(lang).replace(/<svg[\s\S]*?<\/svg>/g, '');
    assert.doesNotMatch(html, /Claude Code|OpenCode|US\$|\$\s?0\.87|0\.87|d[oó]lar|dollar/i);
  });

  test(`/${lang}/ presenta el home lab en presente`, () => {
    const html = page(lang);
    assert.match(html, /Orange Pi/);
    assert.match(html, /Dokploy/);
    assert.doesNotMatch(html, /en alg[uú]n momento|someday|eventually|planeo|plan to/i);
  });
}

test('/en/ no arrastra el texto de los pop-ups en español', () => {
  const en = page('en');
  for (const es of ['Decisiones de diseño', 'Ver detalle', 'Cerrar', 'Captura pendiente']) {
    assert.doesNotMatch(en, new RegExp(es));
  }
});

for (const lang of ['es', 'en']) {
  test(`/${lang}/ la terminal decorativa no menciona proyectos que ya no se muestran`, () => {
    assert.doesNotMatch(page(lang), /tourney-rank|devharness/);
  });
}
