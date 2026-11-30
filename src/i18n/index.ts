// Idiomas do site. O português fica na raiz (endereços antigos) e o inglês em /en/.
export const LOCALES = ['pt-br', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'pt-br';

/** Código usado em `lang`, `hreflang` e na formatação de datas. */
export const HTML_LANG: Record<Locale, string> = { 'pt-br': 'pt-BR', en: 'en' };

export const toLocale = (value?: string): Locale => LOCALES.find((l) => l === value) ?? DEFAULT_LOCALE;
export const otherLocale = (locale: Locale): Locale => (locale === 'en' ? 'pt-br' : 'en');

/** Endereço de um caminho (começando em "/") no idioma pedido. */
export const localePath = (locale: Locale, path: string) => (locale === DEFAULT_LOCALE ? path : `/${locale}${path}`);

/** O mesmo caminho em outro idioma, sem verificar se a página existe. */
export function switchLocale(pathname: string, from: Locale, to: Locale) {
  const bare = from === DEFAULT_LOCALE ? pathname : pathname.slice(from.length + 1) || '/';
  return localePath(to, bare);
}

/** Valor do parâmetro `[...locale]` das rotas: vazio no idioma padrão. */
export const localeParam = (locale: Locale) => (locale === DEFAULT_LOCALE ? undefined : locale);

/** `getStaticPaths` das páginas que existem em todos os idiomas. */
export const localePaths = () => LOCALES.map((locale) => ({ params: { locale: localeParam(locale) }, props: { locale } }));
