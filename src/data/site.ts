/**
 * Confirmed facts and page status for the Performance 2027 website.
 *
 * Only information approved by the organisers belongs here. Anything not yet
 * confirmed stays out, and the pages show it as "Coming soon" or "TBA".
 * To publish a section, update its `status` and fill in its page.
 */

export type PageStatus = 'pending' | 'partial' | 'available';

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
  /** ISO date (YYYY-MM-DD). Leave undefined until the real date is known. */
  date?: string;
  text: string;
}

export interface PastEdition {
  year: number;
  city: string;
  url: string;
  note?: string;
}

export const event = {
  name: 'Performance 2027',
  series: 'IFIP WG 7.3',
  seriesName: 'IFIP WG 7.3 Performance',
  symposium:
    'International Symposium on Computer Performance, Modelling, Measurements and Evaluation',
  location: 'Madrid, Spain',
  year: 2027,
} as const;

/**
 * Standing description of the series, quoted verbatim from the visible home
 * page text of the latest edition, https://performance2026.github.io/ (the
 * same sentence appears, with minor wording differences, on the 2025 and 2023
 * sites). Do not edit or extend it without a source.
 */
export const about = [
  'The conference aims to bring together researchers interested in understanding and improving the performance of communication systems through state-of-the-art quantitative models and solution techniques.',
] as const;

/** Home hero photograph (owner-selected, licence verified on Wikimedia Commons). */
export const heroPhoto = {
  alt: 'The Metrópolis building on the corner of Calle de Alcalá and Gran Vía in Madrid, with its dark dome topped by a winged statue, under a clear blue sky.',
  author: 'Diego Delso',
  source:
    'https://commons.wikimedia.org/wiki/File:Edificio_Metr%C3%B3polis,_calle_de_Alcal%C3%A1,_Madrid,_Espa%C3%B1a,_2017-05-18,_DD_08.jpg',
  licence: 'CC BY-SA 4.0',
  licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
} as const;

export const home: NavItem = {
  label: 'Home',
  href: '/',
  status: 'available',
  summary: '',
};

export const sections: NavItem[] = [
  {
    label: 'Call for Papers',
    href: '/call-for-papers/',
    status: 'pending',
    summary: 'The call for papers will be published here.',
  },
  {
    label: 'Programme',
    href: '/programme/',
    status: 'pending',
    summary: 'The conference programme will be published here.',
  },
  {
    label: 'Organisation',
    href: '/organisation/',
    status: 'pending',
    summary: 'The people organising the conference will be listed here.',
  },
  {
    label: 'Registration',
    href: '/registration/',
    status: 'pending',
    summary: 'Registration information will be published here.',
  },
  {
    label: 'Venue',
    href: '/venue/',
    status: 'partial',
    summary: `${event.location}.`,
    tba: 'Venue',
  },
  {
    label: 'Contact',
    href: '/contact/',
    status: 'partial',
    summary: 'Contact details and past editions.',
  },
];

/** Main navigation, in display order. */
export const navigation: NavItem[] = [home, ...sections];

/** Sections shown as cards on the Home page. */
export const homeCards: NavItem[] = sections.filter(
  (s) => s.href !== '/contact/',
);

/** Newest first. Set the launch date when the site is first published. */
export const updates: Update[] = [
  { text: 'The Performance 2027 website is online.' },
];

export const pastEditions: PastEdition[] = [
  { year: 2026, city: 'Ghent', url: 'https://performance2026.github.io/' },
  {
    year: 2025,
    city: 'Amsterdam',
    url: 'https://performance2025.sciencesconf.org/',
  },
  {
    year: 2024,
    city: 'Venice',
    url: 'https://sigmetrics.org/sigmetrics2024/',
    note: 'joint with ACM SIGMETRICS',
  },
  {
    year: 2023,
    city: 'Chicago',
    url: 'https://performance2023.sciencesconf.org/',
  },
  {
    year: 2022,
    city: 'Mumbai',
    url: 'https://www.sigmetrics.org/sigmetrics2022/',
    note: 'joint with ACM SIGMETRICS',
  },
];
