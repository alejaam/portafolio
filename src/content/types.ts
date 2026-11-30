import type { IconId } from './icons';

export type Lang = 'es' | 'en';

/** Enlace con texto visible. */
export interface Link {
  label: string;
  href: string;
}

/**
 * Forma del contenido de cada idioma. `es.ts` y `en.ts` la cumplen, así que
 * un texto que falta en un idioma rompe `pnpm check`.
 */
export interface Content {
  lang: Lang;
  meta: {
    title: string;
    description: string;
    /** Enlace "saltar al contenido" para teclado y lectores de pantalla. */
    skipLabel: string;
  };
  header: {
    name: string;
    homeLabel: string;
    navLabel: string;
    langSwitchLabel: string;
    langNames: Record<Lang, string>;
  };
  /** Anclas de las secciones (en el idioma de la URL) y su texto en el menú. */
  sections: {
    projects: { id: string; label: string };
    about: { id: string; label: string };
    stack: { id: string; label: string };
    experience: { id: string; label: string };
    contact: { id: string; label: string };
  };
  hero: {
    label: string;
    /** Nombre: es el h1 de la página. */
    title: string;
    /** Propuesta de valor, en una frase. */
    value: string;
    /** Dato verificable que respalda la propuesta. */
    support: string;
    /** Botones, en este orden. El del CV se agrega cuando exista la página. */
    actions: { label: string; href: string; primary?: boolean }[];
  };
  about: {
    /** Párrafos de "Sobre mí", en orden. */
    paragraphs: string[];
  };
  now: {
    label: string;
    role: string;
    meta: string;
  };
  stats: { label: string; value: string; text: string }[];
  projects: {
    /** Nombre accesible del carrusel (región desplazable). */
    carouselLabel: string;
    openLabel: string;
    closeLabel: string;
    decisionsLabel: string;
    stackLabel: string;
    stagesLabel: string;
    codeLabel: string;
    imagePending: string;
    /**
     * Lista editable: cambiar, agregar o reordenar proyectos es editar este
     * arreglo. Sin tope; el carrusel se desliza.
     */
    items: {
      /** Identificador estable: forma el id del pop-up. */
      slug: string;
      label: string;
      name: string;
      status?: string;
      /** Una línea, para la tarjeta. */
      tagline: string;
      /** Texto completo, para el pop-up. */
      description: string;
      stack: string;
      decisions: string[];
      stages?: { name: string; highlight?: boolean }[];
      /** Repo público; si falta, el pop-up muestra `note`. */
      code?: string;
      note?: string;
      /** Captura; si falta, se muestra el placeholder. */
      image?: { src: string; alt: string };
    }[];
  };
  experience: {
    items: { dates: string; role: string; company: string; text: string }[];
  };
  stack: {
    label: string;
    /** Dos épocas: lo que Boss escribió y operó directamente, y cómo trabaja con IA. */
    eras: {
      id: 'before' | 'ai';
      label: string;
      note: string;
      groups: {
        label: string;
        /**
         * `text`: frase que explica la práctica. `icon`: logo de la herramienta (ver icons.ts).
         * `wordmark`: herramienta sin logo en el set; se muestra su nombre en un tile del mismo tamaño.
         * Sin niveles ni porcentajes.
         */
        items: { name: string; text?: string; icon?: IconId; wordmark?: boolean }[];
      }[];
    }[];
  };
  contact: {
    terminal: { alt: string; lines: string[] };
    email: { label: string; address: string };
    linksLabel: string;
    links: Link[];
  };
}
