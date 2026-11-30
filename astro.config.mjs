// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Endereços do site anterior que mudaram de lugar; valem para os dois idiomas.
const moved = {
  '/about': '/links/',
  '/about/me': '/links/',
  '/cv/me': '/cv/',
  '/cv/mini': '/cv/',
  '/cv/simple': '/cv/',
  '/cv/experience': '/cv/',
  '/experience': '/cv/',
  '/presentations/talks': '/presentations/',
  '/search': '/blog/',
  '/skills': '/cv/',
  '/education': '/cv/',
  '/education/01-unisinos-seg-2017': '/cv/',
  '/education/02-senai-redes-2010': '/cv/',
  '/education/03-unisinos-seg-2008': '/cv/',
  '/education/04-tecnico-redes-estrela': '/cv/',
  '/experience/job-01-4all': '/cv/',
  '/experience/job-02-poatek': '/cv/',
  '/experience/job-03-sicredi': '/cv/',
  '/experience/job-04-stefanini': '/cv/',
  '/experience/job-05-jive': '/cv/',
  '/experience/job-06-poatek-agco': '/cv/',
  '/categories': '/tags/',
  '/categories/development': '/tags/',
  '/categories/docker': '/tags/',
  '/categories/grafana': '/tags/',
  '/categories/infrastructure': '/tags/',
  '/categories/monitoring': '/tags/',
  '/categories/php': '/tags/',
  '/categories/podcasts': '/tags/',
  '/categories/prometheus': '/tags/',
  '/categories/terraform': '/tags/',
};
const redirects = {
  ...moved,
  // A mesma lista sob /en/, onde ficava a versão em inglês.
  ...Object.fromEntries(Object.entries(moved).map(([from, to]) => [`/en${from}`, `/en${to}`])),
  '/tags/node_exporter': '/tags/node-exporter/',
};

export default defineConfig({
  // Domínio publicado; public/CNAME precisa ter o mesmo nome.
  site: 'https://rafaeldutra.me',
  redirects,
  // Português na raiz, inglês em /en/.
  i18n: {
    defaultLocale: 'pt-br',
    locales: ['pt-br', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap({ i18n: { defaultLocale: 'pt-br', locales: { 'pt-br': 'pt-BR', en: 'en' } } })],
  server: {
    // Nomes aceitos pelo servidor de desenvolvimento, além de localhost e IPs.
    allowedHosts: (process.env.ALLOWED_HOSTS ?? '').split(',').filter(Boolean),
  },
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
    },
  },
});
