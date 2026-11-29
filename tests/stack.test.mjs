// Pruebas de la sección de stack (antes de la IA / con IA) sobre dist/.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const page = (lang) => readFileSync(`${dist}${lang}/index.html`, 'utf8');

const strip = (html) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&(?:amp|#38);/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

/** Fila del stack completa. */
function stackRow(html) {
  const start = html.indexOf('data-row="stack"');
  assert.ok(start > -1, 'no se encontró la fila del stack');
  const end = html.indexOf('data-row="experience"', start);
  return html.slice(start, end);
}

/** Una época: { groups: [{ label, items }] }. */
function era(html, name) {
  const m = html.match(new RegExp(`<section[^>]*data-era="${name}"[\\s\\S]*?</section>`));
  assert.ok(m, `no se encontró la época ${name}`);
  const groups = [...m[0].matchAll(/<div class="stack__group">([\s\S]*?)<\/ul>\s*<\/div>/g)].map(([, g]) => ({
    label: strip(g.match(/<h4[^>]*>([\s\S]*?)<\/h4>/)[1]),
    items: [...g.matchAll(/<li class="tech(?: tech--(?:logo|word))?"[^>]*>([\s\S]*?)<\/li>/g)].map(([, li]) =>
      strip(li.match(/<span class="tech__name">([\s\S]*?)<\/span>/)?.[1] ?? li),
    ),
  }));
  return { html: m[0], groups };
}

const BEFORE = {
  es: [
    ['Lenguajes', ['Go', 'JavaScript', 'SQL', 'Bash']],
    ['Frontend', ['React', 'Vite']],
    ['Bases de datos', ['PostgreSQL', 'MongoDB', 'SQLite']],
    ['Cloud y DevOps', ['Docker y Compose', 'GitHub Actions']],
    ['Testing y calidad', ['Pruebas automatizadas', 'Pruebas sobre el build', 'Análisis estático']],
  ],
  en: [
    ['Languages', ['Go', 'JavaScript', 'SQL', 'Bash']],
    ['Frontend', ['React', 'Vite']],
    ['Databases', ['PostgreSQL', 'MongoDB', 'SQLite']],
    ['Cloud & DevOps', ['Docker & Compose', 'GitHub Actions']],
    ['Testing & quality', ['Automated testing', 'Build tests', 'Static analysis']],
  ],
};

for (const lang of ['es', 'en']) {
  test(`/${lang}/ el stack "antes de la IA" agrupa por categorías, sin lo que Boss no usó`, () => {
    const { groups } = era(stackRow(page(lang)), 'before');
    assert.deepEqual(
      groups.map((g) => [g.label, g.items]),
      BEFORE[lang],
    );
  });

  test(`/${lang}/ el stack "con IA" tiene prácticas y home lab, cada una con al menos una entrada`, () => {
    const { groups } = era(stackRow(page(lang)), 'ai');
    assert.ok(groups.length >= 2);
    for (const g of groups) assert.ok(g.items.length >= 1, `${g.label}: sin entradas`);
    const all = groups.flatMap((g) => g.items).join(' | ');
    for (const needed of ['TDD', 'MCP', 'Dokploy', 'Traefik', 'Tailscale']) {
      assert.ok(all.includes(needed), `falta ${needed}`);
    }
  });

  test(`/${lang}/ el stack no usa porcentajes, barras ni estrellas de nivel`, () => {
    const row = stackRow(page(lang)).replace(/<svg[\s\S]*?<\/svg>/g, '');
    assert.doesNotMatch(row, /\d\s?%|progressbar|<progress|<meter|★|⭐|role="meter"|style="[^"]*width/i);
  });

  test(`/${lang}/ el stack no incluye lo que no se usó a mano ni nombres de herramientas de agentes`, () => {
    const row = stackRow(page(lang));
    assert.doesNotMatch(row, /TanStack|Tailwind|Astro|ESLint|Nginx|TypeScript|Claude Code|OpenCode/);
  });
}

const LOGOS = {
  before: ['Go', 'JavaScript', 'SQL', 'Bash', 'React', 'Vite', 'PostgreSQL', 'MongoDB', 'SQLite', 'GitHub Actions'],
  ai: ['MCP', 'Traefik', 'Tailscale'],
};

for (const lang of ['es', 'en']) {
  test(`/${lang}/ las herramientas con logo oficial llevan un SVG decorativo con trazo y haz de luz`, () => {
    const row = stackRow(page(lang));
    for (const name of ['before', 'ai']) {
      const html = era(row, name).html;
      const tiles = [...html.matchAll(/<li class="tech tech--logo"[^>]*>([\s\S]*?)<\/li>/g)].map(([, li]) => li);
      const names = tiles.map((li) => strip(li.match(/<span class="tech__name">([\s\S]*?)<\/span>/)[1]));
      for (const expected of LOGOS[name]) {
        assert.ok(names.includes(expected), `${name}: falta el logo de ${expected}`);
      }
      for (const li of tiles) {
        assert.match(li, /<svg class="tech__icon"[^>]*aria-hidden="true"/, 'el SVG es decorativo');
        assert.match(li, /<path class="tech__base"[^>]*\bd="[^"]{20,}"/, 'falta el contorno');
        assert.match(li, /<path class="tech__beam"[^>]*\bpathLength="100"/, 'falta el haz de luz');
        assert.doesNotMatch(li, /<title>/, 'el nombre accesible es el texto, no el <title>');
      }
    }
  });
}

for (const lang of ['es', 'en']) {
  test(`/${lang}/ la fila del stack es una región con nombre, ligada a su encabezado`, () => {
    const html = page(lang);
    const open = html.match(/<section[^>]*class="row row--stack"[^>]*>/);
    assert.ok(open, 'la fila del stack debe ser un <section>');
    const labelled = open[0].match(/aria-labelledby="([^"]+)"/)?.[1];
    assert.ok(labelled, 'falta aria-labelledby');
    assert.match(html, new RegExp(`<h2[^>]*\\bid="${labelled}"`));
  });
}
