/**
 * Content collections: every value organisers may change lives in
 * `src/content/` and is checked against these schemas when the site is built.
 * A missing field, an unknown field, a misspelt status or an impossible date
 * stops the build with a message naming the file and the field.
 *
 * Docs: https://docs.astro.build/en/guides/content-collections/
 */
import { readFile } from 'node:fs/promises';
import { defineCollection } from 'astro:content';
import { glob, type Loader } from 'astro/loaders';
import { z } from 'astro/zod';

/** Page status: `pending` shows "Coming soon" and publishes no body text. */
export const pageStatuses = ['pending', 'partial', 'available'] as const;

/** Treats an empty or whitespace-only value as left out. */
const blankToAbsent = (value: unknown) =>
  value === null || (typeof value === 'string' && value.trim() === '')
    ? undefined
    : value;

/** Optional single value: absent or empty shows as "TBA" (or nothing). */
const optionalText = z.preprocess(
  blankToAbsent,
  z.string().trim().min(1).optional(),
);

/** Optional real calendar date written as YYYY-MM-DD. */
const optionalDate = z.preprocess(
  blankToAbsent,
  z.iso
    .date({ error: 'Use a real calendar date written as YYYY-MM-DD.' })
    .optional(),
);

/**
 * YAML turns an unquoted `2027-02-30` into a Date for 2 March without any
 * error. This wrapper hands the date to the schema exactly as written in the
 * file, so impossible dates fail the build instead of moving silently.
 */
function keepDatesAsWritten(loader: Loader, fields: string[]): Loader {
  return {
    ...loader,
    load: (context) =>
      loader.load({
        ...context,
        parseData: async (props) => {
          const data: Record<string, unknown> = { ...props.data };
          if (props.filePath) {
            for (const field of fields) {
              if (!(data[field] instanceof Date)) continue;
              const source = await readFile(props.filePath, 'utf-8');
              const match = source.match(
                new RegExp(`^\\s*${field}\\s*:\\s*(.+?)\\s*$`, 'm'),
              );
              if (match) {
                data[field] = match[1]
                  .replace(/\s+#.*$/, '')
                  .replace(/^['"]|['"]$/g, '');
              }
            }
          }
          return context.parseData({
            ...props,
            data: data as typeof props.data,
          });
        },
      }),
  };
}

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.strictObject({
    title: z.string().trim().min(1),
    lead: z.string().trim().min(1),
    status: z.enum(pageStatuses),
    summary: z.string().trim().min(1),
    order: z.number().int(),
    notice: optionalText,
    showOnHome: z.boolean().default(true),
  }),
});

const event = defineCollection({
  loader: glob({ pattern: 'event.yaml', base: './src/content/settings' }),
  schema: z.strictObject({
    name: z.string().trim().min(1),
    series: z.string().trim().min(1),
    seriesName: z.string().trim().min(1),
    symposium: z.string().trim().min(1),
    city: z.string().trim().min(1),
    country: z.string().trim().min(1),
    year: z.number().int(),
    venue: optionalText,
    contactEmail: z.preprocess(
      blankToAbsent,
      z.email({ error: 'Use a valid email address.' }).optional(),
    ),
  }),
});

const home = defineCollection({
  loader: glob({ pattern: 'home.yaml', base: './src/content/settings' }),
  schema: z.strictObject({
    about: z.array(z.string().trim().min(1)).min(1),
    heroPhoto: z.strictObject({
      alt: z.string().trim().min(1),
      author: z.string().trim().min(1),
      source: z.url(),
      licence: z.string().trim().min(1),
      licenceUrl: z.url(),
    }),
  }),
});

const updates = defineCollection({
  loader: keepDatesAsWritten(
    glob({ pattern: '*.md', base: './src/content/updates' }),
    ['date'],
  ),
  schema: z.strictObject({
    date: optionalDate,
  }),
});

const pastEditions = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/past-editions' }),
  schema: z.strictObject({
    year: z.number().int(),
    city: z.string().trim().min(1),
    url: z.url(),
    note: optionalText,
  }),
});

/** One file per committee role; members appear in the order written. */
const committee = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/committee' }),
  schema: z.strictObject({
    role: z.string().trim().min(1),
    order: z.number().int(),
    members: z
      .array(
        z.strictObject({
          name: z.string().trim().min(1),
          affiliations: z.array(z.string().trim().min(1)).min(1),
        }),
      )
      .min(1),
  }),
});

export const collections = {
  pages,
  event,
  home,
  updates,
  pastEditions,
  committee,
};
