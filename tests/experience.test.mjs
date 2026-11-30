// Pruebas de la sección de experiencia sobre dist/.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const page = (lang) => readFileSync(`${dist}${lang}/index.html`, 'utf8');
const strip = (html) =>
  html
    .replace(/<[^>]+>/g, '')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

const JOBS = {
  es: [
    [
      'feb 2024 — hoy',
      'Software Engineer · Mercado Libre',
      'Backend en Go para emisión de tarjetas y pagos. He trabajado en procesos por lotes con límite de tasa de escritura y operaciones en bloque, ajustados a los límites del almacenamiento, y en la generación y subida de archivos en paralelo con concurrencia acotada. También en servicios orientados a eventos, en la migración de su persistencia a NoSQL y en nuevas formas de entrega para servicios existentes, de API a archivo. He coordinado la baja por fases de un sistema legado, con fecha de corte para los consumidores y verificación de tráfico antes de retirar cada componente.',
    ],
    [
      'jun 2021 — feb 2024',
      'Software Development Analyst · Mercado Libre',
      'Integraciones con proveedores y migración de tarjetas entre plataformas. Participé en una migración en la que ambos sistemas convivieron: las solicitudes se enrutaban según el estado de cada elemento y los equipos que consumían el servicio no tuvieron que cambiar nada. También en el diseño de la recuperación ante respuestas perdidas en la creación de tarjetas, con una clave de idempotencia como base, y en la integración de un proveedor de tarjetas prepago, con enrutamiento entre proveedores y pruebas por país.',
    ],
    [
      'ago 2020 — jun 2021',
      'Web Developer Jr · Segmail',
      'Trabajé en el desarrollo y mantenimiento de una plataforma de logística de envíos. Integré APIs de terceros para la gestión de inventario y participé en mejoras de interfaz y experiencia de usuario.',
    ],
    [
      'sep 2019 — ago 2020',
      'Intern PHP · Master Loyalty Group',
      'Trabajé en el mantenimiento y la optimización del sitio web interno principal.',
    ],
  ],
  en: [
    [
      'Feb 2024 — present',
      'Software Engineer · Mercado Libre',
      'Go backend for card issuing and payments. I’ve worked on batch processes with write rate limiting and bulk operations, sized to storage limits, and on parallel file generation and upload with bounded concurrency. Also on event-driven services, migrating their persistence to NoSQL, and new delivery options for existing services, from API to file. I’ve coordinated the phased shutdown of a legacy system, with a cutoff date for consumers and traffic verification before removing each component.',
    ],
    [
      'Jun 2021 — Feb 2024',
      'Software Development Analyst · Mercado Libre',
      'Provider integrations and card migrations between platforms. I took part in a migration where both systems ran side by side: requests were routed by each item’s state, and the teams consuming the service didn’t have to change anything. Also in designing recovery from lost responses in card creation, built on an idempotency key, and in integrating a prepaid card provider, with routing between providers and per-country testing.',
    ],
    [
      'Aug 2020 — Jun 2021',
      'Junior Web Developer · Segmail',
      'I worked on developing and maintaining a shipping logistics platform. I integrated third-party APIs for stock management and took part in interface and user experience improvements.',
    ],
    [
      'Sep 2019 — Aug 2020',
      'PHP Intern · Master Loyalty Group',
      'I worked on maintaining and optimizing the company’s main internal website.',
    ],
  ],
};

for (const lang of ['es', 'en']) {
  test(`/${lang}/ Experiencia: cuatro puestos, cada uno con su párrafo aprobado`, () => {
    const html = page(lang);
    const jobs = [...html.matchAll(/<li class="job">([\s\S]*?)<\/li>/g)].map(([, li]) => [
      strip(li.match(/<p class="job__dates[^"]*">([\s\S]*?)<\/p>/)[1]),
      strip(li.match(/<h3 class="job__role">([\s\S]*?)<\/h3>/)[1]),
      strip(li.match(/<p class="job__text">([\s\S]*?)<\/p>/)[1]),
    ]);
    assert.deepEqual(jobs, JOBS[lang].map(([d, r, t]) => [d, r, strip(t)]));
  });

  test(`/${lang}/ ya no quedan textos provisionales`, () => {
    assert.doesNotMatch(page(lang), /\[pendiente|\[pending/i);
  });
}
