import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categoryIds } from './data/categories';

const yearMonth = z.string().regex(/^\d{4}-\d{2}$/, 'use YYYY-MM');

const projects = defineCollection({
	loader: glob({ base: './src/content/projects', pattern: '*.mdx' }),
	schema: z.object({
		title: z.string(),
		tagline: z.string(),
		summary: z.string(),
		company: z.string(),
		role: z.string(),
		// What this person owned on the project, in one line. Shown on the home index.
		scope: z.string(),
		// What this person left the team (standards, docs, tools), in one line. Shown under scope on the home index.
		team: z.string().optional(),
		// Size of the system the project ran at. Shown in the project page facts.
		scale: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
		// Home index lines, best first: the decision (cause) and the number it moved (label, value).
		// anchor is the id on the project page that holds the evidence; check:links verifies it.
		highlights: z
			.array(z.object({ cause: z.string(), label: z.string(), value: z.string(), anchor: z.string() }))
			.min(1)
			.max(3),
		period: z.object({ start: yearMonth, end: yearMonth.nullable() }),
		stack: z.array(z.string()).min(1),
		order: z.number().int(),
	}),
});

// Fixed list, paired with the job-posting items a note answers. Not free tags.
const topics = ['design', 'performance', 'operations', 'team', 'product', 'ai-workflow', 'payments'] as const;

const notes = defineCollection({
	loader: glob({ base: './src/content/notes', pattern: '*.mdx' }),
	schema: z.object({
		title: z.string(),
		// One line, shown in the blog list.
		summary: z.string(),
		// YAML reads an unquoted 2026-12-17 as a Date at UTC midnight, so turn it back into the string the author wrote.
		date: z.preprocess(
			(value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value),
			z.iso.date('use YYYY-MM-DD'),
		),
		// The blog menu groups notes by this; one per note.
		category: z.enum(categoryIds),
		// The project page lists this note under its related notes.
		project: reference('projects').optional(),
		topics: z.array(z.enum(topics)).min(1),
	}),
});

// One record per technical decision. Project pages render them with <Decision id="..." />,
// and the home page lists them all as a decision log, so both read the same text.
const decisions = defineCollection({
	loader: file('src/data/decisions.yaml'),
	schema: z.object({
		order: z.number().int(),
		project: reference('projects'),
		// Short situation for the home decision log; context is the full version on the project page.
		situation: z.string(),
		title: z.string(),
		context: z.string(),
		options: z
			.array(z.object({ name: z.string(), verdict: z.string(), chosen: z.boolean().optional() }))
			.min(2)
			.refine((options) => options.filter((option) => option.chosen).length === 1, 'mark exactly one option chosen'),
		criteria: z.string(),
		result: z.string(),
		note: z.string().optional(),
	}),
});

export const collections = { projects, notes, decisions };
