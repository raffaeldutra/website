import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Arquivos em <coleção>/<idioma>/nome.md. O id é "idioma/nome", ou "idioma/slug" quando há `slug`.
const markdown = (dir: string) =>
  glob({
    pattern: '{pt-br,en}/**/*.md',
    base: `./src/content/${dir}`,
    generateId: ({ entry, data }) => {
      const [locale, ...path] = entry.replace(/\.md$/, '').split('/');
      return `${locale}/${data.slug ?? path.join('/')}`;
    },
  });

const entry = z.object({
  title: z.string(),
  date: z.coerce.date(),
  description: z.string().optional(),
  tags: z.array(z.string()).default([]),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
});

export const collections = {
  blog: defineCollection({ loader: markdown('blog'), schema: entry }),
  talks: defineCollection({ loader: markdown('talks'), schema: entry }),
  projects: defineCollection({
    loader: markdown('projects'),
    schema: z.object({
      title: z.string(),
      description: z.string(),
      category: z.string().optional(),
      repo: z.url().optional(),
      demo: z.url().optional(),
      tags: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      order: z.number().default(0),
      draft: z.boolean().default(false),
    }),
  }),
  pages: defineCollection({
    loader: markdown('pages'),
    schema: z.object({
      title: z.string(),
      headline: z.string().optional(),
      description: z.string().optional(),
    }),
  }),
};
