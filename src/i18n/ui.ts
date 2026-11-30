// Textos da interface. O conteúdo em Markdown fica em src/content/<coleção>/<idioma>/.
import { SITE } from '../consts';
import type { Locale } from '.';

const pt = {
  description: SITE.description,
  /** Rótulos do menu e do rodapé que substituem os de src/consts.ts, por endereço ou rótulo. */
  labels: {} as Record<string, string>,
  mainNav: 'Principal',
  footerNav: 'Links',
  search: 'Buscar artigos',
  themeToggle: 'Alternar tema claro e escuro',
  switchTo: 'Read in English',
  featured: 'Destaques',
  moreArticles: 'Mais artigos',
  seeAll: 'Ver todos →',
  allArticles: 'Todos os artigos',
  nothingYet: 'Nada publicado ainda.',
  noResults: 'Nenhum artigo encontrado.',
  talks: 'Palestras',
  talksLead: 'Apresentações e workshops.',
  projects: 'Projetos',
  projectsLead: 'Ferramentas e código aberto.',
  noProjects: 'Nenhum projeto publicado ainda.',
  repository: 'Repositório ↗',
  tagsLead: 'Navegue por assunto.',
  allTags: '← Todas as tags',
  onThisPage: 'Nesta página',
  readingTime: (minutes: number) => `${minutes} min de leitura`,
  notFound: 'Página não encontrada',
  backHome: '← Voltar ao início',
};

const en: typeof pt = {
  description: 'DevOps / SRE: infrastructure automation, Kubernetes, CI/CD and cloud. Porto Alegre/RS, Brazil.',
  labels: {
    '/projects/': 'Projects',
    '/presentations/': 'Talks',
    '/cv/': 'Resume',
    'E-mail': 'Email',
    'Mais links': 'More links',
  },
  mainNav: 'Main',
  footerNav: 'Links',
  search: 'Search articles',
  themeToggle: 'Toggle light and dark theme',
  switchTo: 'Ler em português',
  featured: 'Featured',
  moreArticles: 'More articles',
  seeAll: 'See all →',
  allArticles: 'All articles',
  nothingYet: 'Nothing published yet.',
  noResults: 'No articles found.',
  talks: 'Talks',
  talksLead: 'Presentations and workshops.',
  projects: 'Projects',
  projectsLead: 'Tools and open source.',
  noProjects: 'No projects published yet.',
  repository: 'Repository ↗',
  tagsLead: 'Browse by topic.',
  allTags: '← All tags',
  onThisPage: 'On this page',
  readingTime: (minutes) => `${minutes} min read`,
  notFound: 'Page not found',
  backHome: '← Back to home',
};

export const ui: Record<Locale, typeof pt> = { 'pt-br': pt, en };
