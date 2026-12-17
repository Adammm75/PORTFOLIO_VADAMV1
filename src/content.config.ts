import { glob } from 'astro/loaders'
import { defineCollection, z } from 'astro:content'

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      description: z.string(),
      tags: z.array(z.string()),
      image: image().optional(),
      link: z.string().url().optional(),
      /** Fiche projet affichée en tête de page. */
      role: z.string().optional(),
      context: z.string().optional(),
      stack: z.array(z.string()).optional(),
      links: z
        .array(z.object({ label: z.string(), href: z.string().url() }))
        .optional(),
      startDate: z.coerce.date().optional(),
      endDate: z.coerce.date().optional(),
    }),
})

export const collections = { projects }
