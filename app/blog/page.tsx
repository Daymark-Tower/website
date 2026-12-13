import type { Metadata } from "next";
import { getAllPosts } from "../../lib/posts";
import BlogCard from "../../components/BlogCard";
import BlogFilters from "../../components/BlogFilters";
import { Breadcrumb, JsonLd, SectionHead } from "../../components/ui";
import { SITE_URL, STUDIO_NAME } from "../../lib/studio";

const URL = `${SITE_URL}/blog`;
const TITLE = "Devlog — Behind the Scenes of Our Games | Daymark Tower";
const DESCRIPTION =
  "Devlogs, design notes and studio news from Daymark Tower: how we are building Inkyzoo and what makes a cozy game fair.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: STUDIO_NAME, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title: "Daymark Tower Blog", description: DESCRIPTION },
};

const blogPageSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${URL}/#blog`,
  name: "Daymark Tower Blog",
  description: DESCRIPTION,
  url: URL,
  inLanguage: "en-US",
  publisher: { "@id": `${SITE_URL}/#organization` },
  isPartOf: { "@id": `${SITE_URL}/#website` },
  blogPost: getAllPosts().map((p) => ({
    "@type": "BlogPosting",
    "@id": `${URL}/${p.slug}/#article`,
    headline: p.title,
    url: `${URL}/${p.slug}`,
    datePublished: p.date,
    dateModified: p.updated,
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${URL}/#breadcrumb`,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Blog", item: URL },
  ],
};

export default function BlogPage() {
  const posts    = getAllPosts();
  const featured = posts.find(p => p.featured) ?? posts[0];
  const rest     = posts.filter(p => p.slug !== featured?.slug);

  return (
    <>
      <JsonLd data={[blogPageSchema, breadcrumbSchema]} />

      <section className="relative overflow-hidden">
        <div
          className="absolute inset-x-0 top-0 h-[420px] pointer-events-none"
          style={{ background: "radial-gradient(60% 70% at 50% 0%, var(--bg-tint) 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <div className="wrap relative pt-10 md:pt-14 pb-12">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Devlog" }]} />
          <SectionHead
            as="h1"
            eyebrow="The Daymark Tower devlog"
            title="Devlogs"
            accent="and studio notes."
            lead="How we design, draw and build our games, what we learn from playtests, and news from the studio."
          />
        </div>
      </section>

      <div className="wrap pb-24">
        {featured && (
          <div className="mb-16">
            <BlogCard post={featured} featured />
          </div>
        )}

        {rest.length > 0 && <BlogFilters posts={rest} />}

        {posts.length === 0 && (
          <div className="card text-center py-20">
            <p className="title-3 mb-2">No posts yet</p>
            <p style={{ color: "var(--muted)" }}>We&apos;re working on something great. Check back soon!</p>
          </div>
        )}
      </div>
    </>
  );
}
