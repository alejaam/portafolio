// Pruebas de la sección "Sobre mí" sobre dist/.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const page = (lang) => readFileSync(`${dist}${lang}/index.html`, 'utf8');

const COPY = {
  es: {
    id: 'sobre-mi',
    label: 'Sobre mí',
    paragraphs: [
      'Soy backend engineer y trabajo sobre todo con Go. Antes de escribir código me gusta entender qué problema hay de fondo y si resolverlo de verdad le sirve a alguien; muchas veces la mejor decisión es hacer menos. Cuando ya está claro, busco algo que funcione, lo pongo en producción y lo mejoro con lo que voy aprendiendo.',
      'Lo que más me atrae es lo que pasa cuando un sistema crece: qué falla primero, cómo se reparte la carga y cómo se diseña para que un fallo no sea un desastre. También me interesa cómo los agentes de IA pueden formar parte del proceso de desarrollo, y por eso construyo devagentx.',
      'Aporto más donde el problema todavía no está del todo definido y hay que ayudar a aclararlo antes de construir.',
    ],
  },
  en: {
    id: 'about',
    label: 'About',
    paragraphs: [
      'I’m a backend engineer, mostly working in Go. Before writing code I like to understand the underlying problem and whether solving it actually helps anyone; often the best call is to do less. Once that’s clear, I look for something that works, put it in production, and improve it as I learn.',
      'What draws me most is what happens when a system grows: what breaks first, how load gets spread, and how to design so a failure isn’t a disaster. I’m also interested in how AI agents can be part of the development process, which is why I’m building devagentx.',
      'I add the most value where the problem isn’t fully defined yet and needs clarifying before anything gets built.',
    ],
  },
};

/** Fila del bento con data-row="..." (hasta que cierra su <div>/<section> de nivel superior). */
function row(html, name) {
  const start = html.indexOf(`data-row="${name}"`);
  assert.ok(start > -1, `no se encontró la fila ${name}`);
  const next = html.indexOf('data-row="', start + 10);
  return html.slice(start, next === -1 ? undefined : next);
}

for (const lang of ['es', 'en']) {
  const c = COPY[lang];

  test(`/${lang}/ "Sobre mí" lleva el texto aprobado, en tres párrafos`, () => {
    const about = row(page(lang), 'about');
    assert.match(about, new RegExp(`id="${c.id}"`));
    assert.match(about, new RegExp(`<h2[^>]*>${c.label}</h2>`));
    const paragraphs = [...about.matchAll(/<p class="about__text">([\s\S]*?)<\/p>/g)].map((m) => m[1].trim());
    assert.deepEqual(paragraphs, c.paragraphs);
  });

  test(`/${lang}/ "Con qué trabajo" va junto a "Sobre mí" y Experiencia queda sola`, () => {
    const html = page(lang);
    assert.match(row(html, 'about'), /cell--stack/);
    assert.doesNotMatch(row(html, 'experience'), /cell--stack/);
  });

  test(`/${lang}/ el menú incluye "Sobre mí" entre Proyectos y Experiencia`, () => {
    const html = page(lang);
    const nav = html.match(/<nav class="site-nav"[\s\S]*?<\/nav>/)[0];
    const anchors = [...nav.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
    const proj = lang === 'es' ? 'proyectos' : 'projects';
    const exp = lang === 'es' ? 'experiencia' : 'experience';
    const cont = lang === 'es' ? 'contacto' : 'contact';
    assert.deepEqual(anchors, [proj, c.id, exp, cont]);
  });
}

test('/en/ no arrastra el texto de "Sobre mí" en español', () => {
  const en = page('en');
  assert.doesNotMatch(en, /Soy backend engineer|Sobre mí/);
});
