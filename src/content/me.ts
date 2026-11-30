import { SITE_HOST } from './site.js';

/**
 * El portafolio como API. Esta es la única fuente del JSON: el endpoint
 * `/v1/me.json` lo sirve tal cual y la terminal de contacto lo muestra, así que
 * lo que se ve es lo que responde un `curl` real. Solo datos que el sitio ya
 * publica; sin disponibilidad para empleo ni contrato.
 */
export const ME_LINES = [
  '{',
  '  "name": "Alejandro Alamar",',
  '  "role": "Backend Engineer",',
  '  "stack": ["Go", "PostgreSQL", "Docker"],',
  '  "open_to": ["freelance projects"]',
  '}',
];

export const ME_JSON = `${ME_LINES.join('\n')}\n`;

/** Los mismos datos como objeto (los usa también el JSON-LD de las páginas). */
export const ME = JSON.parse(ME_JSON) as { name: string; role: string; stack: string[]; open_to: string[] };

/** Líneas de la terminal decorativa: el comando y su respuesta. */
export const terminalLines = (host: string = SITE_HOST): string[] => ['$ curl -s \\', `    ${host}/v1/me.json`, ...ME_LINES];
