# portafolio

Portafolio personal de Alejandro Alamar, Backend Engineer en Go. Es un sitio estático hecho con [Astro](https://astro.build), en español (`/es/`) e inglés (`/en/`).

## Requisitos

- Node.js 22.23.4 o superior
- pnpm 10 (`corepack enable` toma la versión declarada en `package.json`)

## Instalar

```sh
pnpm install --frozen-lockfile
```

## Desarrollar

```sh
pnpm dev        # servidor local en http://localhost:4321 (la raíz redirige a /es/)
pnpm check      # verificación de tipos y plantillas (astro check)
```

## Compilar

```sh
pnpm build      # genera el sitio estático en dist/ y luego corre las pruebas
pnpm preview    # sirve dist/ localmente para revisarlo
```

## Verificar un cambio

```sh
pnpm verify     # instala, revisa tipos, compila y corre las pruebas
```

Es el mismo comando que ejecuta GitHub en cada PR (`.github/workflows/ci.yml`). Si pasa, el cambio se puede mezclar. Las PRs van hacia `main`, que es la rama que se publica.

## Pruebas

```sh
pnpm test       # corre tests/*.test.mjs con el runner de Node (node:test)
```

No usan dependencias extra. `pnpm build` las corre al terminar, así que una regresión rompe la verificación automática:

- `tests/paths.test.mjs`: `localizePath` (cambio de idioma sin duplicar prefijos como `/en/es/`).
- `tests/dist.test.mjs`: revisa `dist/`: la raíz redirige a `/es/`, existen `/es/` y `/en/` con su `lang`, y el selector apunta al otro idioma y marca el actual. También que la página tenga las filas del bento en orden, los enlaces a los repos y al correo, y que el menú apunte a anclas existentes. Necesita un build previo.
- `tests/styles.test.mjs`: el CSS no usa `border-radius`, `box-shadow` ni degradados, y declara las cinco fuentes locales, que existen en `public/fonts/` como woff2 válidos.

## Estructura

```
src/
  content/       todo el texto del sitio
    es.ts        contenido en español
    en.ts        contenido en inglés
    types.ts     forma del contenido; ambos idiomas la cumplen
    contact.ts   correo, LinkedIn y GitHub
    paths.js     idiomas disponibles y helpers de rutas (JS para probarlo con Node)
    index.ts     punto de entrada: contenido por idioma y reexporta paths.js
  components/    componentes (cabecera con menú y selector ES/EN)
  layouts/       documento HTML base
  pages/[lang]/  genera /es/ y /en/: la página de inicio bento
  styles/
    global.css   variables de diseño, retícula y estilos de la página
    fonts.css    @font-face de las fuentes locales
public/fonts/    Familjen Grotesk (400, 500, 700) e IBM Plex Mono (400, 500) en woff2
tests/           pruebas con node:test (rutas, sitio compilado y reglas del CSS)
```

- **Textos:** se editan solo en `src/content/es.ts` y `src/content/en.ts` (los datos de contacto, en `src/content/contact.ts`). Los componentes no tienen textos propios.
- **Estilos:** CSS propio con variables en `src/styles/global.css`, sin Tailwind ni librerías de componentes.
- **Fuentes:** los cinco `.woff2` están incluidos en `public/fonts/` y se sirven desde el propio sitio (sin CDN). Licencia SIL Open Font License 1.1; origen y detalles en `public/fonts/README.md`.

## Contenido pendiente

- **CV:** será una página web en formato Harvard (ES/EN), visible en el navegador e imprimible o guardable como PDF desde ahí; no habrá un PDF adjunto. Cuando exista, se agrega el botón del hero y se actualiza la prueba que hoy prohíbe enlazar `/cv/`.
- **Capturas de los proyectos:** hoy los proyectos usan un placeholder. Cada proyecto de `src/content/{es,en}.ts` acepta un campo `image`.
- **Logo de Dokploy:** no está en ningún set abierto; se muestra como tile de texto.

## Despliegue (Cloudflare Pages)

El sitio se publica como estático en `alejaam-dev.pages.dev`. El dominio vive en un solo lugar: `src/content/site.js` (`SITE_HOST`); de ahí salen `site` de Astro, el sitemap, los `canonical`, Open Graph, el JSON-LD y el `curl` de la terminal de contacto.

1. Cloudflare → **Workers & Pages → Create → Pages → Connect to Git** → `alejaam/portafolio`.
2. **Project name:** `alejaam-dev`. **Production branch:** `main`.
3. **Build command:** `pnpm build` (compila y corre las pruebas). **Output directory:** `dist`.
4. Node lo fija `.node-version`. Si el primer build se queja de la versión, cambiarla ahí (el proyecto pide Node ≥ 22.23.4).

Archivos de `public/` que Cloudflare interpreta:

| Archivo | Para qué |
|---|---|
| `_headers` | Cabeceras de seguridad (incluye una CSP con `script-src 'self'`) y caché inmutable de `/_astro/*` y `/fonts/*`. |
| `_redirects` | `/` → `/es/` con una redirección HTTP 302 (el `<meta refresh>` de Astro queda de respaldo). |
| `robots.txt` | Permite todo el rastreo y declara el sitemap. |
| `og.png` | Imagen para compartir (1200 × 630). Se regenera desde `docs/og-image.html`. |

La CSP no permite scripts inline, por eso `astro.config.mjs` fija `assetsInlineLimit: 0`: el script del pop-up de proyectos sale como archivo. Una prueba (`tests/seo.test.mjs`) falla si reaparece un script inline.

### Descubrimiento (buscadores y asistentes de IA)

Investigación y fuentes en `docs/` del directorio personal (`2026-11-30-portafolio-indexacion-ia.md`). Resumen: no hay un truco específico para IA; importa estar bien indexado en Google y Bing, tener datos estructurados coherentes y perfiles de GitHub y LinkedIn consistentes. Después de publicar:

1. Verificar el sitio en **Google Search Console** y enviar `sitemap-index.xml`.
2. Importarlo a **Bing Webmaster Tools** (su informe "AI Performance" muestra citas en Copilot).
3. Comprobar que ningún bot reciba un bloqueo (esto prueba reglas por User-Agent, no la verificación por IP):

```bash
for ua in "OAI-SearchBot/1.0" "Claude-SearchBot" "GPTBot/1.0" "ClaudeBot/1.0" "PerplexityBot/1.0" \
          "Googlebot/2.1" "bingbot/2.0" "Applebot/0.1"; do
  printf '%s -> ' "$ua"; curl -s -o /dev/null -w '%{http_code}\n' -A "$ua" https://alejaam-dev.pages.dev/es/
done
```

Los rastreadores de entrenamiento (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended) están permitidos. Para excluirlos sin perder la búsqueda, añadir a `public/robots.txt` un bloque `User-agent: <bot>` con `Disallow: /` por cada uno.

Los datos estructurados incluyen solo lo que el sitio ya muestra: sin empleador ni disponibilidad de empleo.
