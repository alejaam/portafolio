import type { APIRoute } from 'astro';
import { ME_JSON } from '../../content/me';

// Archivo estático generado en el build: /v1/me.json
export const GET: APIRoute = () =>
  new Response(ME_JSON, { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
