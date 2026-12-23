import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const RESOURCE_TYPES = ['lecture', 'exam', 'solution', 'summary', 'reference'] as const;
export const RESOURCE_STATUSES = ['published', 'draft', 'review', 'archived'] as const;
export const SUPPORTED_LANGS = ['fa', 'en'] as const;

const courses = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/courses' }),
  schema: z.object({
    slug: z.string().min(2).regex(/^[a-z0-9-]+$/, 'Course slug must be lowercase kebab-case'),
    lang: z.enum(SUPPORTED_LANGS),
    code: z.string().min(2),
    title: z.string().min(2),
    description: z.string().min(10),
    department: z.string().optional(),
    instructor: z.string().optional(),
    semester: z.string().optional(),
    credits: z.number().int().min(1).max(6).optional(),
    level: z.enum(['introductory', 'intermediate', 'advanced']).default('introductory'),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }),
});

const resources = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/resources' }),
  schema: z.object({
    title: z.string().min(3),
    description: z.string().min(10),
    course: z.string().min(2),
    type: z.enum(RESOURCE_TYPES),
    lang: z.enum(SUPPORTED_LANGS),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    status: z.enum(RESOURCE_STATUSES).default('published'),
    slug: z.string().regex(/^[a-z0-9-]+$/).optional(),
    translationKey: z.string().min(2).optional(),
    order: z.number().optional(),
    featured: z.boolean().default(false),
    author: z.string().optional(),
    tags: z.array(z.string()).default([]),
    pdf: z.string().optional(),
    pdfPages: z.number().int().positive().optional(),
    pdfSize: z.string().optional(),
    attachments: z
      .array(
        z.object({
          label: z.string().min(2),
          path: z.string().min(2),
          kind: z.enum(['pdf', 'slides', 'code', 'dataset', 'archive', 'other']).default('other'),
          size: z.string().optional(),
        })
      )
      .default([]),
    related: z.array(z.string()).default([]),
  }),
});

export const collections = { courses, resources };
