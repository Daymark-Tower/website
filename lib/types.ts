/** Shared type definitions — safe to import in both Server and Client components */

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  /** Last material edit; defaults to date */
  updated: string;
  /** Shorter <title> for search results when the headline is long */
  seoTitle?: string;
  author: string;
  category: string;
  tags: string[];
  image: string;
  imageAlt: string;
  readTime: number;
  featured: boolean;
  /** "Key takeaways" bullets — the short, quotable answer shown above the article */
  summary: string[];
}

export interface Post extends PostMeta {
  content: string;
}

/* ── Published apps ──────────────────────────────────────────── */

export interface AppScreenshot {
  src: string;
  alt: string;
}

export interface AppFaq {
  q: string;
  a: string;
}

export interface AppFeature {
  title: string;
  body: string;
  bullets?: string[];
}

export interface AppGalleryItem {
  src: string;
  alt: string;
  label: string;
}

export interface AppEntry {
  /** Slug — also the /apps/[slug] route segment */
  id: string;
  /** Exact Google Play listing title */
  title: string;
  /** Short form used in nav, breadcrumbs and OG cards */
  shortName: string;
  /** Former or secondary name, emitted as schema alternateName */
  alternateName?: string;
  genre: string;
  accent: "blue" | "green" | "amber";
  /** "coming-soon" apps get a notify CTA instead of a store link and no SoftwareApplication schema */
  status: "live" | "coming-soon";
  packageName: string;
  /** Google Play listing — required once status is "live" */
  playStoreUrl?: string;
  iconUrl: string;
  operatingSystem: string;
  applicationCategory: string;
  applicationSubCategory: string;
  /** ISO date of the last Play Store update (live apps) */
  storeUpdated?: string;
  containsAds: boolean;
  /** Google Play lists in-app purchases */
  inAppPurchases?: boolean;
  /** Blog post tags that mark a post as being about this app */
  postTags: string[];
  /** Short "best for" line used by the home app picker */
  highlight: string;
  /** Play Store short description */
  tagline: string;
  /** Card copy on the home grid and /apps index */
  description: string;
  seoTitle: string;
  seoDescription: string;
  schemaDescription: string;
  keywords: string[];
  intro: string[];
  features: AppFeature[];
  faq: AppFaq[];
  screenshots: AppScreenshot[];
  /** Extra key facts for games, e.g. ["Levels", "200 in 8 worlds"] */
  gameFacts?: [string, string][];
  /** Optional art strip on the landing page, e.g. a game's worlds */
  gallery?: { title: string; items: AppGalleryItem[] };
}
