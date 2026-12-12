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

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
  }),
});

export const collections = { work, blog };
