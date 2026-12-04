// TypeScript shapes of the data coming from GET /api/content

/** Text in two languages */
export interface Localized {
  en: string;
  ar: string;
}

export interface Stat {
  value: string;
  label: Localized;
}

export interface Project {
  slug: string;
  name: Localized;
  tag: Localized;
  short: Localized;
  image: string;
  imageFit: 'cover' | 'contain';
  imageBg?: string;
}

export interface Company {
  _id: string;
  slug: string;
  name: Localized;
  sector: Localized;
  location: Localized;
  markets?: Localized;
  tagline: Localized;
  summary: Localized;
  stats: Stat[];
  website?: { label: string; url: string };
  logo: string;
  image: string;
  imagePosition: string;
  statement?: { label: Localized; text: Localized };
  projects: Project[];
}

export interface Leader {
  _id: string;
  slug: string;
  name: Localized;
  role: Localized;
  title: Localized;
  photo: string;
  excerpt: Localized;
  quote: Localized;
  message: { en: string[]; ar: string[] };
  link?: string;
}

export interface Partner {
  _id: string;
  name: string;
  logo: string;
  darkLogo: boolean;
  featured: boolean;
}

export interface Sector {
  _id: string;
  slug: string;
  icon: string;
  name: Localized;
  text: Localized;
  company: string;
}

/** One piece of an article body (only one field is set per block) */
export interface ArticleBlock {
  h?: string;
  p?: string;
  quote?: string;
  ol?: string[];
  cards?: [string, string][];
}

export interface Article {
  _id: string;
  slug: string;
  kind: Localized;
  title: Localized;
  excerpt: Localized;
  lead: Localized;
  image: string;
  blocks: { en: ArticleBlock[]; ar: ArticleBlock[] };
}

export interface AlbumItem {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  caption: Localized;
}

export interface Album {
  _id: string;
  slug: string;
  title: Localized;
  text: Localized;
  cover: string;
  items: AlbumItem[];
}

export interface SiteContent {
  companies: Company[];
  leaders: Leader[];
  partners: Partner[];
  sectors: Sector[];
  articles: Article[];
  albums: Album[];
}
