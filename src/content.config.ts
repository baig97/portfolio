import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const work = defineCollection({
  loader: glob({ base: "./src/content/work", pattern: "*.mdx" }),
  schema: ({ image }) => z.object({
    title: z.string(),
    slug: z.string(),
    summary: z.string(),
    status: z.string().min(1),
    seoTitle: z.string().min(1),
    description: z.string().min(1),
    role: z.string(),
    website: z.url().optional(),
    topic: z.string().min(1),
    tags: z.array(z.string()).default([]),
    invitation: z.string().optional(),
    contactSubject: z.string().min(1).max(150).optional(),
    conversation: z.string().optional(),
    related: z.array(z.object({ slug: z.string(), hook: z.string() })).default([]),
    order: z.number(),
    cover: image(),
    alt: z.string(),
  }),
});

const devlog = defineCollection({
  loader: glob({ base: "./src/content/devlog", pattern: "*.{md,mdx}" }),
  schema: ({ image }) => z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    cover: image(),
    alt: z.string().min(1),
    socialImage: image().optional(),
    socialAlt: z.string().min(1).optional(),
    tags: z.array(z.string().min(1)).min(1),
    invitation: z.string().min(1),
    conversation: z.string().min(1),
    contactSubject: z.string().min(1).max(150),
    publishedAt: z.coerce.date(),
  }),
});

export const collections = { work, devlog };
