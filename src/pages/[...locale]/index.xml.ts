import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../../consts';
import { HTML_LANG, localePaths, type Locale } from '../../i18n';
import { ui } from '../../i18n/ui';
import { entryPath, published } from '../../lib/content';

export const getStaticPaths = localePaths;

export async function GET(context: APIContext) {
  const { locale } = context.props as { locale: Locale };
  const posts = await published('blog', locale);
  return rss({
    title: SITE.title,
    description: ui[locale].description,
    site: context.site!,
    customData: `<language>${HTML_LANG[locale]}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: entryPath(post),
    })),
  });
}
