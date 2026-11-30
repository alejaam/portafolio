import {
  GITHUB_URL,
  EMAIL,
  LINKEDIN_URL,
} from './contact';
import { terminalLines } from './me';
import type { Content } from './types';

export const en: Content = {
  lang: 'en',
  meta: {
    title: 'Alejandro Alamar · Go Backend Engineer',
    description:
      'Alejandro Alamar, Go Backend Engineer. Five-plus years building high-demand systems at Mercado Libre, plus tools that put AI agents to work writing code.',
    skipLabel: 'Skip to content',
  },
  header: {
    name: 'Alejandro Alamar',
    homeLabel: 'Alejandro Alamar, home',
    navLabel: 'Sections',
    langSwitchLabel: 'Language',
    langNames: { es: 'Español', en: 'English' },
  },
  sections: {
    projects: { id: 'projects', label: 'Projects' },
    about: { id: 'about', label: 'About' },
    stack: { id: 'stack', label: 'Stack' },
    experience: { id: 'experience', label: 'Experience' },
    contact: { id: 'contact', label: 'Contact' },
  },
  hero: {
    label: 'Backend Engineer · Go',
    title: 'Alejandro Alamar',
    value:
      'I understand the problem before proposing a solution, then ship something that works first so we can improve it after.',
    support:
      'Five-plus years building and maintaining high-demand systems at Mercado Libre, currently a Software Engineer.',
    actions: [
      { label: 'GitHub', href: GITHUB_URL },
      { label: 'LinkedIn', href: LINKEDIN_URL },
      { label: 'Contact', href: `mailto:${EMAIL}`, primary: true },
    ],
  },
  about: {
    paragraphs: [
      'I’m a backend engineer, mostly working in Go. Before writing code I like to understand the underlying problem and whether solving it actually helps anyone; often the best call is to do less. Once that’s clear, I look for something that works, put it in production, and improve it as I learn.',
      'What draws me most is what happens when a system grows: what breaks first, how load gets spread, and how to design so a failure isn’t a disaster. I’m also interested in how AI agents can be part of the development process, which is why I’m building devagentx.',
      'I add the most value where the problem isn’t fully defined yet and needs clarifying before anything gets built.',
    ],
  },
  now: {
    label: 'Now',
    role: 'Software Engineer at Mercado Libre',
    meta: 'Feb 2024 — present · remote, Mexico',
  },
  stats: [
    { label: 'Track record', value: '5+', text: 'years at Mercado Libre' },
    {
      label: 'Infrastructure',
      value: 'Home lab',
      text: 'An Orange Pi at home running Dokploy, Docker and Traefik, reachable over Tailscale. CI with GitHub Actions.',
    },
  ],
  projects: {
    carouselLabel: 'Featured projects',
    openLabel: 'View details',
    closeLabel: 'Close',
    decisionsLabel: 'Design decisions',
    stackLabel: 'Stack',
    stagesLabel: 'Pipeline stages',
    codeLabel: 'View code on GitHub',
    imagePending: 'Screenshot coming',
    items: [
      {
        slug: 'micha',
        label: 'App · finance',
        name: 'micha',
        tagline: 'Finances for shared expenses between couples, roommates or families.',
        image: { src: '/projects/micha-saldos.webp', alt: 'micha balances screen: income-proportional settlement where Luis owes Ana $2,767.60. Sample data.' },
        description:
          'Finances for shared expenses between couples, roommates or families. Each household logs its expenses, splits them by what each person contributes, and at month end works out who owes whom.',
        stack: 'Go · React · PostgreSQL',
        decisions: [
          'Versioned REST API (/v1) with JWT and bcrypt-hashed passwords.',
          'Per-household authorization in its own middleware.',
          'Request ID, CORS and graceful shutdown with a timeout.',
          'Versioned SQL migrations, applied on startup.',
          'Hexagonal architecture: settlement rules depend on neither HTTP nor the database.',
        ],
        code: 'https://github.com/alejaam/micha',
      },
      {
        slug: 'devagentx',
        label: 'Software factory',
        name: 'devagentx',
        status: '2026 · in progress',
        tagline: 'From a GitHub issue to a pull request ready to approve.',
        image: { src: '/projects/devagentx-tablero.webp', alt: 'devagentx board showing the stages of a task: Backlog, Queue, Brain, Build / Loop, Test, Needs you and PR ready. Sample data.' },
        description:
          'A personal software factory: it takes a GitHub issue holding a code specification and carries it all the way to a pull request ready to approve. It makes use of the subscriptions and skills I already have installed and works with the agent harnesses I use. It does not handle general tasks, only code specifications.',
        stack: 'Go · Docker · MCP · React',
        decisions: [
          'A single executor with concurrency slots.',
          'Exclusive lock per run: two agents never touch the same task.',
          'CI and static analysis in the review stage.',
        ],
        stages: [
          { name: 'backlog' },
          { name: 'implement' },
          { name: 'review' },
          { name: 'human_test', highlight: true },
          { name: 'pull request' },
        ],
        note: 'Private repository.',
      },
      {
        slug: 'twitch-gpt-bot',
        label: 'Service · bot',
        name: 'twitch-gpt-bot',
        status: 'In development',
        tagline: 'A Twitch chat bot that answers commands with a language model.',
        description:
          'A Twitch chat bot that answers viewers’ commands with a language model. It connects outbound over IRC on TLS, so it needs no public IP, and limits replies per user and by length.',
        stack: 'Go · Gemini / NVIDIA NIM',
        decisions: [
          'Per-user rate limit, in memory: a single instance. With several replicas it would need a shared store.',
          'Reconnection with exponential backoff.',
          'Timeouts and context cancellation on every model call.',
          'Swappable model provider.',
          'Health check for the container, and CI.',
        ],
        code: 'https://github.com/alejaam/twitch-gpt-bot',
      },
    ],
  },
  experience: {
    items: [
      {
        dates: 'Feb 2024 — present',
        role: 'Software Engineer',
        company: 'Mercado Libre',
        text: 'Go backend for card issuing and payments. I’ve worked on batch processes with write rate limiting and bulk operations, sized to storage limits, and on parallel file generation and upload with bounded concurrency. Also on event-driven services, migrating their persistence to NoSQL, and new delivery options for existing services, from API to file. I’ve coordinated the phased shutdown of a legacy system, with a cutoff date for consumers and traffic verification before removing each component.',
      },
      {
        dates: 'Jun 2021 — Feb 2024',
        role: 'Software Development Analyst',
        company: 'Mercado Libre',
        text: 'Provider integrations and card migrations between platforms. I took part in a migration where both systems ran side by side: requests were routed by each item’s state, and the teams consuming the service didn’t have to change anything. Also in designing recovery from lost responses in card creation, built on an idempotency key, and in integrating a prepaid card provider, with routing between providers and per-country testing.',
      },
      {
        dates: 'Aug 2020 — Jun 2021',
        role: 'Junior Web Developer',
        company: 'Segmail',
        text: 'I worked on developing and maintaining a shipping logistics platform. I integrated third-party APIs for stock management and took part in interface and user experience improvements.',
      },
      {
        dates: 'Sep 2019 — Aug 2020',
        role: 'PHP Intern',
        company: 'Master Loyalty Group',
        text: 'I worked on maintaining and optimizing the company’s main internal website.',
      },
    ],
  },
  stack: {
    label: 'Tech stack',
    eras: [
      {
        id: 'before',
        label: 'Before AI',
        note: 'What I wrote and ran myself.',
        groups: [
          { label: 'Languages', items: [{ name: 'Go', icon: 'go' }, { name: 'JavaScript', icon: 'javascript' }, { name: 'SQL', icon: 'database' }, { name: 'Bash', icon: 'gnubash' }] },
          { label: 'Frontend', items: [{ name: 'React', icon: 'react' }, { name: 'Vite', icon: 'vite' }] },
          { label: 'Databases', items: [{ name: 'PostgreSQL', icon: 'postgresql' }, { name: 'MongoDB', icon: 'mongodb' }, { name: 'SQLite', icon: 'sqlite' }] },
          {
            label: 'Cloud & DevOps',
            items: [{ name: 'Docker & Compose', icon: 'docker' }, { name: 'GitHub Actions', icon: 'githubactions' }],
          },
          {
            label: 'Testing & quality',
            items: [{ name: 'Automated testing' }, { name: 'Build tests' }, { name: 'Static analysis' }],
          },
        ],
      },
      {
        id: 'ai',
        label: 'With AI',
        note: 'My role changed: from writing every line to defining what gets built, how it’s verified, and reviewing what agents deliver.',
        groups: [
          {
            label: 'Workflow',
            items: [
              { name: 'TDD', text: 'Test first; the agent implements until it passes.' },
              { name: 'Specifications', text: 'An issue with the spec goes in, a PR comes out.' },
              { name: 'Review', text: 'Static analysis, a second model and a human test.' },
            ],
          },
          {
            label: 'Agents',
            items: [
              { name: 'Context', text: 'AGENTS.md, skills and memory.' },
              { name: 'Harness', text: 'Isolated sandbox, per-run locks and CI as a gate.' },
              { name: 'MCP', icon: 'modelcontextprotocol', text: 'My own server in Go.' },
            ],
          },
          { label: 'Home lab', items: [{ name: 'Dokploy', wordmark: true }, { name: 'Traefik', icon: 'traefikproxy' }, { name: 'Tailscale', icon: 'tailscale' }] },
        ],
      },
    ],
  },
  contact: {
    terminal: {
      alt: 'Decorative terminal output: a curl to the site’s /v1/me.json file, which returns JSON with name, role and stack.',
      lines: terminalLines(),
    },
    email: { label: 'Get in touch', address: EMAIL },
    linksLabel: 'Elsewhere',
    links: [
      { label: 'LinkedIn', href: LINKEDIN_URL },
      { label: 'GitHub', href: GITHUB_URL },
    ],
  },
};
