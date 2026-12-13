import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ABOUT, FOUNDED, PLAY_DEV_URL, SITE_URL, STUDIO_NAME, SUPPORT_EMAIL, TAGLINE } from "../lib/studio";

/* Self-hosted (OFL) variable fonts, latin subset, in app/fonts/. next/font/google fetches the CSS at
   build time and Turbopack failed on what Vercel's build machines got back, so the files live in the repo. */
const display = localFont({
  src: "./fonts/bricolage-grotesque-latin-var.woff2",
  weight: "500 800",
  variable: "--font-display",
  display: "swap",
});

const body = localFont({
  src: "./fonts/figtree-latin-var.woff2",
  weight: "400 800",
  variable: "--font-body",
  display: "swap",
});

const DEFAULT_TITLE = "Daymark Tower — Independent Mobile Game Studio";
const DESCRIPTION =
  "Daymark Tower is an independent mobile game studio making cozy puzzle and hidden-object games for Android and iOS. Our first game, Inkyzoo: Find Hidden Animals, is coming soon.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: STUDIO_NAME,
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${STUDIO_NAME}`,
  },
  description: DESCRIPTION,
  keywords: [
    "daymark tower",
    "daymark tower games",
    "indie game studio",
    "mobile game studio",
    "android game developer",
    "cozy mobile games",
    "cozy puzzle games android",
    "hidden object game android",
    "find hidden animals",
    "inkyzoo",
    "seek and find game",
    "relaxing puzzle game",
    "offline android games",
    "games without ads",
  ],
  authors: [{ name: STUDIO_NAME, url: SITE_URL }],
  creator: STUDIO_NAME,
  publisher: STUDIO_NAME,
  formatDetection: { telephone: false, email: false, address: false },
  alternates: { canonical: SITE_URL },
  /* Favicon and apple touch icon come from app/icon.png and app/apple-icon.png */
  openGraph: {
    title: DEFAULT_TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: STUDIO_NAME,
    /* No hardcoded images — Next.js auto-uses app/opengraph-image.tsx */
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

/* ── Viewport — themeColor must be here, NOT in metadata (Next.js 14+) ── */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf7" },
    { media: "(prefers-color-scheme: dark)",  color: "#09101f" },
  ],
  width: "device-width",
  initialScale: 1,
};

/* ── Global structured data ─────────────────────────────────── */
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: STUDIO_NAME,
  alternateName: ["Daymark Tower Games", "Daymark Tower Studio"],
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/daymark-logo.png`,
    width: 512,
    height: 512,
  },
  image: `${SITE_URL}/opengraph-image`,
  description: ABOUT,
  slogan: TAGLINE,
  email: SUPPORT_EMAIL,
  foundingDate: FOUNDED,
  ...(PLAY_DEV_URL && { sameAs: [PLAY_DEV_URL] }),
  /* Entity facts for answer engines: what the studio makes and knows about */
  knowsAbout: ["Mobile game development", "Game design", "Unity", "Hidden object games", "Puzzle games", "Casual games", "Android games"],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: SUPPORT_EMAIL,
    availableLanguage: ["English"],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: STUDIO_NAME,
  description: DESCRIPTION,
  inLanguage: "en-US",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

/** Inline script injected before React hydrates — prevents flash of wrong theme */
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t)t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* Anti-FOUC: set theme before first paint */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Reveal sections start hidden and are shown by JS — keep them visible without it */}
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <link rel="alternate" type="application/rss+xml" title={`${STUDIO_NAME} Blog`} href={`${SITE_URL}/feed.xml`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 w-full">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
