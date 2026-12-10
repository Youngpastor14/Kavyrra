export type EventCategory =
  | 'Music Festival'
  | 'Exclusive Nightlife'
  | 'Cultural Experience'
  | 'Private Concept';

export interface TicketCategory {
  id: string;
  name: string;
  accessLevel: string;
  description: string;
  inclusions: string[];
}

export interface KavyrraEvent {
  slug: string;
  title: string;
  subtitle: string;
  location: string;
  country: string;
  venue: string;
  category: EventCategory;
  concept: string;
  description: string;
  dateFieldLabel: string;
  dateWindow: string;
  durationFormat: string;
  image?: string;
  visualTheme: 'violet-ring' | 'prism-obsidian' | 'kinetic-concrete' | 'horizon-lattice' | 'submerged-monolith';
  accentColor: string;
  artistSlugs: string[];
  highlights: {
    title: string;
    detail: string;
  }[];
  ticketCategories: TicketCategory[];
  defaultTicketUrl: string;
  isFlagshipDemo: boolean;
}

export interface KavyrraArtist {
  slug: string;
  name: string;
  discipline: string;
  origin: string;
  biography: string;
  creativePractice: string;
  image?: string;
  visualSignature: 'modular-pulse' | 'spatial-echo' | 'kinetic-brass' | 'prism-synth';
  associatedEventSlugs: string[];
  featuredSoundtrackNote: string;
}

export interface JournalArticle {
  slug: string;
  title: string;
  category: 'Architecture' | 'Sound Culture' | 'Nightlife Design' | 'Global Scenes';
  readTime: string;
  editionNote: string;
  excerpt: string;
  body: string[];
  image?: string;
  visualPattern: 'wave-field' | 'monolith-grid' | 'prism-beam' | 'acoustic-orbit';
}

export interface PartnershipTier {
  id: string;
  name: string;
  focus: string;
  description: string;
  deliverables: string[];
}

export interface PrivateFormat {
  id: string;
  title: string;
  setting: string;
  description: string;
  elements: string[];
}
