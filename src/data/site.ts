/**
 * Read-only view of the site content for pages and components.
 *
 * The values themselves live in `src/content/` (see `src/content.config.ts`
 * and `docs/editing-guide.md`). This module only reads, orders and derives
 * them, so organisers never need to edit TypeScript.
 */
import { getCollection, getEntry } from 'astro:content';
import type { pageStatuses } from '../content.config';

export type PageStatus = (typeof pageStatuses)[number];

export interface NavItem {
  label: string;
  href: string;
  status: PageStatus;
  /** One neutral line shown on the Home card. */
  summary: string;
  /** Label of a single value still to be announced, shown with a TBA marker. */
  tba?: string;
}

export interface Update {
  /** ISO date (YYYY-MM-DD). Undefined until the real date is known. */
  date?: string;
  text: string;
}

export interface PastEdition {
  year: number;
  city: string;
  url: string;
  note?: string;
}

const required = <T>(value: T | undefined, file: string): T => {
  if (value === undefined) throw new Error(`Missing content file: ${file}`);
  return value;
};

const eventData = required(
  await getEntry('event', 'event'),
  'src/content/settings/event.yaml',
).data;
const homeData = required(
  await getEntry('home', 'home'),
  'src/content/settings/home.yaml',
).data;

export const event = {
  ...eventData,
  /** "City, Country", or just the country while the city is not confirmed. */
  location: eventData.city
    ? `${eventData.city}, ${eventData.country}`
    : eventData.country,
};

export const about = homeData.about;

export const heroPhoto = homeData.heroPhoto;

export const home: NavItem = {
  label: 'Home',
  href: '/',
  status: 'available',
  summary: '',
};

const pageEntries = (await getCollection('pages')).sort(
  (a, b) => a.data.order - b.data.order,
);

export const sections: NavItem[] = pageEntries.map(({ id, data }) => ({
  label: data.title,
  href: `/${id}/`,
  status: data.status,
  summary: data.summary,
  // The Venue card shows "Venue TBA" exactly while no venue is set.
  tba: id === 'venue' && !event.venue ? 'Venue' : undefined,
}));

/** Main navigation, in display order. */
export const navigation: NavItem[] = [home, ...sections];

/** Sections shown as cards on the Home page. */
export const homeCards: NavItem[] = sections.filter(
  (_, index) => pageEntries[index].data.showOnHome,
);

/** Undated updates first, then newest date first. */
export const updates: Update[] = (await getCollection('updates'))
  .map(({ id, data, body }) => {
    const text = body?.trim();
    if (!text) {
      throw new Error(
        `src/content/updates/${id}.md: the update has no text below the --- line.`,
      );
    }
    return { date: data.date, text };
  })
  .sort((a, b) => {
    if (!a.date || !b.date) return a.date ? 1 : b.date ? -1 : 0;
    return b.date.localeCompare(a.date);
  });

/** Newest first. */
export const pastEditions: PastEdition[] = (await getCollection('pastEditions'))
  .map(({ data }) => data)
  .sort((a, b) => b.year - a.year);

export interface CommitteeRole {
  role: string;
  members: { name: string; affiliations: string[] }[];
}

/** Roles by `order`; members keep the order written in each file. */
export const committee: CommitteeRole[] = (await getCollection('committee'))
  .map(({ data }) => data)
  .sort((a, b) => a.order - b.order)
  .map(({ role, members }) => ({ role, members }));

/** Content entry for an inner page, used by `SectionPage.astro`. */
export const getPage = async (id: string) =>
  required(await getEntry('pages', id), `src/content/pages/${id}.md`);
