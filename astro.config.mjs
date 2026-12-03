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
  // Série Docker de 04 a 07/08/2026, substituída pela série de 6 partes.
  '/blog/2026/08/04/docker-containers-imagens-primeiros-passos': '/blog/2026/08/12/docker-part-1/',
  '/blog/2026/08/05/dockerfile-camadas-cache-multi-stage': '/blog/2026/08/14/docker-part-3/',
  '/blog/2026/08/06/docker-redes-volumes-na-pratica': '/blog/2026/08/15/docker-part-4/',
  '/blog/2026/08/07/docker-compose-orquestrando-containers': '/blog/2026/08/16/docker-part-5/',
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
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'pt-br', locales: { 'pt-br': 'pt-BR', en: 'en' } },
      // Posts levam a data no endereço; ela vira o lastmod do sitemap.
      serialize(item) {
        const date = item.url.match(/\/blog\/(\d{4})\/(\d{2})\/(\d{2})\//);
        if (date) item.lastmod = `${date[1]}-${date[2]}-${date[3]}`;
        return item;
      },
    }),
  ],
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
