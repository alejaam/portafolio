import {
  GITHUB_URL,
  EMAIL,
  LINKEDIN_URL,
} from './contact';
import { terminalLines } from './me';
import type { Content } from './types';

export const es: Content = {
  lang: 'es',
  meta: {
    title: 'Alejandro Alamar · Backend Engineer en Go',
    description:
      'Alejandro Alamar, Backend Engineer en Go. Más de cinco años construyendo sistemas de alta demanda en Mercado Libre y herramientas que ponen a agentes de IA a programar.',
    skipLabel: 'Saltar al contenido',
  },
  header: {
    name: 'Alejandro Alamar',
    homeLabel: 'Alejandro Alamar, inicio',
    navLabel: 'Secciones',
    langSwitchLabel: 'Idioma',
    langNames: { es: 'Español', en: 'English' },
  },
  sections: {
    projects: { id: 'proyectos', label: 'Proyectos' },
    about: { id: 'sobre-mi', label: 'Sobre mí' },
    stack: { id: 'stack', label: 'Stack' },
    experience: { id: 'experiencia', label: 'Experiencia' },
    contact: { id: 'contacto', label: 'Contacto' },
  },
  hero: {
    label: 'Backend Engineer · Go',
    title: 'Alejandro Alamar',
    value:
      'Entiendo el problema antes de proponer una solución, y entrego algo que funciona primero para ir mejorándolo después.',
    support:
      'Más de cinco años construyendo y manteniendo sistemas de alta demanda en Mercado Libre, hoy como Software Engineer.',
    actions: [
      { label: 'GitHub', href: GITHUB_URL },
      { label: 'LinkedIn', href: LINKEDIN_URL },
      { label: 'Contacto', href: `mailto:${EMAIL}`, primary: true },
    ],
  },
  about: {
    paragraphs: [
      'Soy backend engineer y trabajo sobre todo con Go. Antes de escribir código me gusta entender qué problema hay de fondo y si resolverlo de verdad le sirve a alguien; muchas veces la mejor decisión es hacer menos. Cuando ya está claro, busco algo que funcione, lo pongo en producción y lo mejoro con lo que voy aprendiendo.',
      'Lo que más me atrae es lo que pasa cuando un sistema crece: qué falla primero, cómo se reparte la carga y cómo se diseña para que un fallo no sea un desastre. También me interesa cómo los agentes de IA pueden formar parte del proceso de desarrollo, y por eso construyo devagentx.',
      'Aporto más donde el problema todavía no está del todo definido y hay que ayudar a aclararlo antes de construir.',
    ],
  },
  now: {
    label: 'Ahora',
    role: 'Software Engineer en Mercado Libre',
    meta: 'feb 2024 — hoy · remoto, México',
  },
  stats: [
    { label: 'Trayectoria', value: '5+', text: 'años en Mercado Libre' },
    {
      label: 'Infraestructura',
      value: 'Home lab',
      text: 'Orange Pi en casa con Dokploy, Docker y Traefik, accesible por Tailscale. CI con GitHub Actions.',
    },
  ],
  projects: {
    carouselLabel: 'Proyectos destacados',
    openLabel: 'Ver detalle',
    closeLabel: 'Cerrar',
    decisionsLabel: 'Decisiones de diseño',
    stackLabel: 'Stack',
    stagesLabel: 'Etapas del flujo',
    codeLabel: 'Ver código en GitHub',
    imagePending: 'Captura pendiente',
    items: [
      {
        slug: 'micha',
        label: 'App · finanzas',
        name: 'micha',
        tagline: 'Finanzas para gastos compartidos entre parejas, roomies o familias.',
        image: { src: '/projects/micha-saldos.webp', alt: 'Pantalla de balances de micha: liquidación proporcional a ingresos donde Luis debe a Ana $2,767.60. Datos de ejemplo.' },
        description:
          'Finanzas para gastos compartidos entre parejas, roomies o familias. Cada hogar registra sus gastos, los reparte según lo que aporta cada quien y al cierre del mes calcula quién le debe a quién.',
        stack: 'Go · React · PostgreSQL',
        decisions: [
          'API REST versionada (/v1) con JWT y contraseñas con bcrypt.',
          'Autorización por hogar en un middleware propio.',
          'Request ID, CORS y apagado ordenado con tiempo límite.',
          'Migraciones SQL versionadas, aplicadas al arrancar.',
          'Arquitectura hexagonal: las reglas de liquidación no dependen de HTTP ni de la base de datos.',
        ],
        code: 'https://github.com/alejaam/micha',
      },
      {
        slug: 'devagentx',
        label: 'Software factory',
        name: 'devagentx',
        status: '2026 · en curso',
        tagline: 'De un issue de GitHub a un pull request listo para aprobar.',
        image: { src: '/projects/devagentx-tablero.webp', alt: 'Tablero de devagentx con las etapas de una tarea: Backlog, Cola, Brain, Build / Loop, Pruebo, Te necesita y PR lista. Datos de ejemplo.' },
        description:
          'Una software factory personal: toma un issue de GitHub con una especificación de código y lo lleva hasta un pull request listo para aprobar. Aprovecha las suscripciones y skills que ya tengo instalados y es compatible con los harnesses de agentes que uso. No resuelve tareas generales, solo especificaciones de código.',
        stack: 'Go · Docker · MCP · React',
        decisions: [
          'Un solo ejecutor con ranuras de concurrencia.',
          'Bloqueo exclusivo por ejecución: dos agentes no tocan la misma tarea.',
          'CI y análisis estático en la etapa de revisión.',
        ],
        stages: [
          { name: 'backlog' },
          { name: 'implement' },
          { name: 'review' },
          { name: 'human_test', highlight: true },
          { name: 'pull request' },
        ],
        note: 'Repositorio privado.',
      },
      {
        slug: 'twitch-gpt-bot',
        label: 'Servicio · bot',
        name: 'twitch-gpt-bot',
        status: 'En desarrollo',
        tagline: 'Bot de chat de Twitch que responde comandos con un modelo de lenguaje.',
        description:
          'Bot de chat de Twitch que responde comandos de los espectadores con un modelo de lenguaje. Se conecta hacia afuera por IRC sobre TLS, así que no necesita IP pública, y limita las respuestas por usuario y por tamaño.',
        stack: 'Go · Gemini / NVIDIA NIM',
        decisions: [
          'Rate limit por usuario, en memoria: una sola instancia. Con varias réplicas haría falta un almacén compartido.',
          'Reconexión con backoff exponencial.',
          'Timeouts y cancelación por contexto en cada llamada al modelo.',
          'Proveedor de modelo intercambiable.',
          'Health check para el contenedor y CI.',
        ],
        code: 'https://github.com/alejaam/twitch-gpt-bot',
      },
    ],
  },
  experience: {
    items: [
      {
        dates: 'feb 2024 — hoy',
        role: 'Software Engineer',
        company: 'Mercado Libre',
        text: 'Backend en Go para emisión de tarjetas y pagos. He trabajado en procesos por lotes con límite de tasa de escritura y operaciones en bloque, ajustados a los límites del almacenamiento, y en la generación y subida de archivos en paralelo con concurrencia acotada. También en servicios orientados a eventos, en la migración de su persistencia a NoSQL y en nuevas formas de entrega para servicios existentes, de API a archivo. He coordinado la baja por fases de un sistema legado, con fecha de corte para los consumidores y verificación de tráfico antes de retirar cada componente.',
      },
      {
        dates: 'jun 2021 — feb 2024',
        role: 'Software Development Analyst',
        company: 'Mercado Libre',
        text: 'Integraciones con proveedores y migración de tarjetas entre plataformas. Participé en una migración en la que ambos sistemas convivieron: las solicitudes se enrutaban según el estado de cada elemento y los equipos que consumían el servicio no tuvieron que cambiar nada. También en el diseño de la recuperación ante respuestas perdidas en la creación de tarjetas, con una clave de idempotencia como base, y en la integración de un proveedor de tarjetas prepago, con enrutamiento entre proveedores y pruebas por país.',
      },
      {
        dates: 'ago 2020 — jun 2021',
        role: 'Web Developer Jr',
        company: 'Segmail',
        text: 'Trabajé en el desarrollo y mantenimiento de una plataforma de logística de envíos. Integré APIs de terceros para la gestión de inventario y participé en mejoras de interfaz y experiencia de usuario.',
      },
      {
        dates: 'sep 2019 — ago 2020',
        role: 'Intern PHP',
        company: 'Master Loyalty Group',
        text: 'Trabajé en el mantenimiento y la optimización del sitio web interno principal.',
      },
    ],
  },
  stack: {
    label: 'Stack tecnológico',
    eras: [
      {
        id: 'before',
        label: 'Antes de la IA',
        note: 'Lo que escribí y operé directamente.',
        groups: [
          { label: 'Lenguajes', items: [{ name: 'Go', icon: 'go' }, { name: 'JavaScript', icon: 'javascript' }, { name: 'SQL', icon: 'database' }, { name: 'Bash', icon: 'gnubash' }] },
          { label: 'Frontend', items: [{ name: 'React', icon: 'react' }, { name: 'Vite', icon: 'vite' }] },
          { label: 'Bases de datos', items: [{ name: 'PostgreSQL', icon: 'postgresql' }, { name: 'MongoDB', icon: 'mongodb' }, { name: 'SQLite', icon: 'sqlite' }] },
          {
            label: 'Cloud y DevOps',
            items: [{ name: 'Docker y Compose', icon: 'docker' }, { name: 'GitHub Actions', icon: 'githubactions' }],
          },
          {
            label: 'Testing y calidad',
            items: [{ name: 'Pruebas automatizadas' }, { name: 'Pruebas sobre el build' }, { name: 'Análisis estático' }],
          },
        ],
      },
      {
        id: 'ai',
        label: 'Con IA',
        note: 'Mi rol cambió: de escribir cada línea a definir qué se construye, cómo se verifica y revisar lo que entregan los agentes.',
        groups: [
          {
            label: 'Flujo de trabajo',
            items: [
              { name: 'TDD', text: 'La prueba primero; el agente implementa hasta que pasa.' },
              { name: 'Especificaciones', text: 'Un issue con la especificación entra, un PR sale.' },
              { name: 'Revisión', text: 'Análisis estático, un segundo modelo y prueba humana.' },
            ],
          },
          {
            label: 'Agentes',
            items: [
              { name: 'Contexto', text: 'AGENTS.md, skills y memoria.' },
              { name: 'Harness', text: 'Sandbox aislado, bloqueos por ejecución y CI como compuerta.' },
              { name: 'MCP', icon: 'modelcontextprotocol', text: 'Servidor propio en Go.' },
            ],
          },
          { label: 'Home lab', items: [{ name: 'Dokploy', wordmark: true }, { name: 'Traefik', icon: 'traefikproxy' }, { name: 'Tailscale', icon: 'tailscale' }] },
        ],
      },
    ],
  },
  contact: {
    terminal: {
      alt: 'Salida decorativa de una terminal: un curl al archivo /v1/me.json del sitio, que devuelve un JSON con nombre, rol y stack.',
      lines: terminalLines(),
    },
    email: { label: 'Escríbeme', address: EMAIL },
    linksLabel: 'Otros enlaces',
    links: [
      { label: 'LinkedIn', href: LINKEDIN_URL },
      { label: 'GitHub', href: GITHUB_URL },
    ],
  },
};
