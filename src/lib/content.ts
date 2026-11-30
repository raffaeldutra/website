import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { HTML_LANG, localePath, otherLocale, toLocale, type Locale } from '../i18n';

type Section = 'blog' | 'talks';
export type Entry = CollectionEntry<Section>;
type AnyEntry = CollectionEntry<Section | 'projects' | 'pages'>;

/** O id das entradas é "idioma/nome". */
export const localeOf = ({ id }: { id: string }) => toLocale(id.split('/')[0]);
export const nameOf = ({ id }: { id: string }) => id.slice(id.indexOf('/') + 1);

// Rascunhos só aparecem no `make up`.
const visible = (locale: Locale) => (entry: { id: string; data: { draft: boolean } }) =>
  localeOf(entry) === locale && (import.meta.env.DEV || !entry.data.draft);

/** Entradas publicadas no idioma, da mais nova para a mais antiga. */
export async function published<S extends Section>(section: S, locale: Locale): Promise<CollectionEntry<S>[]> {
  const entries = await getCollection(section, visible(locale));
  return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Projetos publicados no idioma, na ordem do campo `order`. */
export async function projects(locale: Locale) {
  const entries = await getCollection('projects', visible(locale));
  return entries.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title));
}

/** Página avulsa de src/content/pages; falha o build se o arquivo não existir. */
export async function page(locale: Locale, name: string) {
  const entry = await getEntry('pages', `${locale}/${name}`);
  if (!entry) throw new Error(`Falta o arquivo src/content/pages/${locale}/${name}.md`);
  return entry;
}

/** Endereço da tradução (arquivo de mesmo nome no outro idioma), ou null se não houver. */
export async function translationOf(entry: AnyEntry) {
  const file = ({ filePath }: AnyEntry) => filePath?.replace(/^.*?\/(pt-br|en)\//, '');
  const locale = otherLocale(localeOf(entry));
  const candidates: AnyEntry[] = await getCollection(entry.collection, (e: AnyEntry) =>
    localeOf(e) === locale && (import.meta.env.DEV || !('draft' in e.data && e.data.draft)),
  );
  const match = candidates.find((e) => file(e) === file(entry));
  if (!match) return null;
  if (match.collection === 'projects') return projectPath(match);
  if (match.collection === 'pages') return pagePath(match);
  return entryPath(match);
}

export const tagSlug = (tag: string) =>
  tag
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Todas as tags do idioma, das mais usadas para as menos usadas. */
export async function allTags(locale: Locale) {
  const entries = [...(await published('blog', locale)), ...(await published('talks', locale)), ...(await projects(locale))];
  const tags = new Map<string, { slug: string; name: string; entries: typeof entries }>();

  for (const entry of entries) {
    for (const name of entry.data.tags) {
      const slug = tagSlug(name);
      const tag = tags.get(slug) ?? { slug, name, entries: [] };
      if (!tag.entries.includes(entry)) tag.entries.push(entry);
      tags.set(slug, tag);
    }
  }

  return [...tags.values()].sort((a, b) => b.entries.length - a.entries.length || a.slug.localeCompare(b.slug));
}

/** Endereço de um post ou palestra, no mesmo formato do site anterior. */
export function entryPath(entry: Entry) {
  const locale = localeOf(entry);
  if (entry.collection === 'talks') return localePath(locale, `/presentations/${nameOf(entry)}/`);
  // Sem `slug` no cabeçalho, o nome é o do arquivo, que começa com a data.
  const slug = nameOf(entry).replace(/^\d{4}-\d{2}-\d{2}-/, '');
  return localePath(locale, `/blog/${isoDate(entry.data.date).replaceAll('-', '/')}/${slug}/`);
}

export const projectPath = (project: CollectionEntry<'projects'>) =>
  localePath(localeOf(project), `/projects/${nameOf(project)}/`);

export const pagePath = (entry: CollectionEntry<'pages'>) => localePath(localeOf(entry), `/${nameOf(entry)}/`);

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);

const format = (date: Date, locale: Locale, options: Intl.DateTimeFormatOptions) =>
  date.toLocaleDateString(HTML_LANG[locale], { ...options, timeZone: 'UTC' });

/** "29 nov 2026" ou "Nov 29, 2026"; sem o ano com `year = false`. */
export const shortDate = (date: Date, locale: Locale, year = true) => {
  const text = format(date, locale, { day: '2-digit', month: 'short', year: year ? 'numeric' : undefined });
  return locale === 'pt-br' ? text.replace(/ de |\./g, ' ').trim() : text;
};

/** "29 de novembro de 2026" ou "November 29, 2026" */
export const longDate = (date: Date, locale: Locale) =>
  format(date, locale, { day: 'numeric', month: 'long', year: 'numeric' });

export const readingTime = (text = '') => Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 200));
