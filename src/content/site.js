// @ts-check
// Dónde vive el sitio publicado. Es JavaScript plano para que `astro.config.mjs`
// lo importe sin compilar TypeScript. PENDIENTE: confirmar el nombre del
// proyecto en Cloudflare Pages; si cambia, se cambia solo aquí.

/** Dominio del sitio publicado (Cloudflare Pages). */
export const SITE_HOST = 'alejaam-dev.pages.dev';

/** URL base, sin barra final. */
export const SITE_URL = `https://${SITE_HOST}`;
