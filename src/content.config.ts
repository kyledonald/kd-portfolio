import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const md = (dir: string) => glob({ pattern: "**/[^_]*.{md,mdx}", base: `./src/content/${dir}` });

const projects = defineCollection({
  loader: md("projects"),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      year: z.number(),
      href: z.url().optional(),
      repo: z.url().optional(),
      repoNote: z.string().optional(), // e.g. "source private"
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
    })
    .refine((d) => !d.cover || d.coverAlt, { message: "coverAlt is required when cover is set" }),
});

const blog = defineCollection({
  loader: md("blog"),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

const credentials = defineCollection({
  loader: md("credentials"),
  schema: z.object({
    name: z.string(),
    issuer: z.string(),
    when: z.string().optional(), // e.g. "2022–2025"
    note: z.string().optional(),
    url: z.url().optional(),
    order: z.number(), // lower = shown first
  }),
});

export const collections = { projects, blog, credentials };
