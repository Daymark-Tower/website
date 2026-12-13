import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Reveal from "../../../components/Reveal";
import BlogCard from "../../../components/BlogCard";
import { AppTile, StatusPill, StoreButton, TINT } from "../../../components/AppCard";
import { Breadcrumb, ButtonLink, FaqList, Icon, JsonLd, SectionHead, TextLink, type IconName } from "../../../components/ui";
import { getAllApps, getAppById, getAllAppIds } from "../../../data/apps";
import { getAllPosts } from "../../../lib/posts";
import { formatDate } from "../../../lib/postUtils";
import { STUDIO_NAME, playtestHref } from "../../../lib/studio";
import {
  appPageUrl,
  softwareApplicationSchema,
  appFaqSchema,
  appBreadcrumbSchema,
} from "../../../lib/appSchema";

export function generateStaticParams() {
  return getAllAppIds();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = getAppById(slug);
  if (!app) return { title: "Game not found" };

  const url = appPageUrl(app);
  const ogImage = {
    url: `${url}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: app.status === "live" ? `${app.title} — free on Google Play` : `${app.title} — coming soon`,
  };

  return {
    title: { absolute: `${app.seoTitle} | ${STUDIO_NAME}` },
    description: app.seoDescription,
    keywords: [...app.keywords, "daymark tower", "android game"],
    alternates: { canonical: url },
    openGraph: {
      title: app.seoTitle,
      description: app.seoDescription,
      url,
      siteName: STUDIO_NAME,
      type: "website",
      locale: "en_US",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: app.seoTitle,
      description: app.seoDescription,
      images: [ogImage.url],
    },
  };
}

const FEATURE_CHIPS = ["chip-amber", "chip-pink", "chip-blue", "chip-green", "chip-violet"];
const FEATURE_ICONS: IconName[] = ["search", "map", "sparkle", "shield", "help", "heart"];

export default async function AppPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getAppById(slug);
  if (!app) notFound();

  const live = app.status === "live";
  const otherApps = getAllApps().filter((a) => a.id !== app.id);
  /* Posts about this app, matched on the same tags the blog CTA uses */
  const relatedPosts = getAllPosts()
    .filter((p) => app.postTags.some((t) => p.tags.includes(t)))
    .slice(0, 3);
  const updated = app.storeUpdated ? formatDate(app.storeUpdated) : null;

  /* Key facts — the on-page echo of the schema, phrased for answer engines */
  const facts: [string, string][] = [
    ["Developer", STUDIO_NAME],
    ["Status", live ? "On Google Play" : "In development"],
    ["Price", app.inAppPurchases ? "Free, with optional in-app purchases" : "Free to download"],
    ["Ads", app.containsAds ? "Contains ads" : live ? "No ads" : "None at launch"],
    ["Works offline", "Yes"],
    ["Genre", app.genre],
    ...(app.gameFacts ?? []),
    ["Platform", live ? app.operatingSystem : `${app.operatingSystem} first, iOS later`],
    ...(updated ? [["Last updated", updated] as [string, string]] : []),
    ["Package", app.packageName],
  ];

  return (
    <>
      <JsonLd data={[...(live ? [softwareApplicationSchema(app)] : []), appFaqSchema(app), appBreadcrumbSchema(app)]} />

      {/* ── Hero ─── */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-x-0 top-0 h-[520px] pointer-events-none"
          style={{ background: "radial-gradient(60% 70% at 70% 0%, var(--bg-tint) 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <div className="wrap relative pt-10 md:pt-14 pb-16 md:pb-24">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Games", href: "/apps" }, { label: app.shortName }]} />

          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] items-center">
            <div>
              <div className="flex items-center gap-4 mb-7">
                <Image
                  src={app.iconUrl}
                  alt={`${app.title} icon`}
                  width={76} height={76}
                  className="rounded-[20px]"
                  style={{ boxShadow: "0 12px 30px rgba(15, 26, 51, 0.18)" }}
                  priority
                />
                <div className="flex flex-col items-start gap-1.5">
                  <p className="eyebrow">{app.genre}</p>
                  <p className="small" style={{ color: "var(--muted)" }}>
                    by {STUDIO_NAME}{updated ? ` · Updated ${updated}` : ""}
                  </p>
                </div>
              </div>
              <StatusPill app={app} />
              <h1 className="display-2 mt-4" style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}>{app.title}</h1>
              <p className="lead mt-5" style={{ maxWidth: 560 }}>{app.tagline}</p>

              <div className="flex flex-wrap items-center gap-3 mt-8">
                <StoreButton app={app} />
                {live ? (
                  <ButtonLink href="#faq" variant="light" chip={false}>Questions</ButtonLink>
                ) : (
                  <ButtonLink href={playtestHref(app.shortName)} variant="light" chip={false} external>Join the playtest</ButtonLink>
                )}
              </div>

              <div className="flex flex-wrap gap-2 mt-8">
                <span className="tag">Free</span>
                <span className={`tag ${app.containsAds ? "tag-amber" : "tag-green"}`}>
                  {app.containsAds ? "Contains ads" : live ? "No ads" : "No ads at launch"}
                </span>
                {app.inAppPurchases && <span className="tag tag-blue">In-app purchases</span>}
                <span className="tag tag-brand">Plays offline</span>
                <span className="tag">{app.operatingSystem}</span>
              </div>
            </div>

            {/* Showcase: two screenshots on the app's tint */}
            <div className="relative rounded-[32px] p-6 sm:p-10 overflow-hidden" style={{ background: TINT[app.accent] }}>
              <div className="flex justify-center gap-4 sm:gap-6">
                {app.screenshots.slice(0, 2).map((shot, i) => (
                  <div
                    key={shot.src}
                    className="rounded-[24px] overflow-hidden w-[46%] max-w-[230px]"
                    style={{
                      border: "5px solid var(--navy)",
                      boxShadow: "0 24px 50px rgba(15, 26, 51, 0.22)",
                      transform: i === 0 ? "rotate(-3deg) translateY(8px)" : "rotate(3deg) translateY(-8px)",
                    }}
                  >
                    <Image src={shot.src} alt={shot.alt} width={540} height={1200} className="w-full h-auto" sizes="230px" priority={i === 0} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── What is it? + key facts ─── */}
      <section className="section bg-soft">
        <div className="wrap grid gap-12 lg:grid-cols-[1.3fr_1fr] items-start">
          <div>
            <p className="eyebrow mb-4">Overview</p>
            <h2 className="display-2">{`What is ${app.shortName}?`}</h2>
            <div className="mt-7 flex flex-col gap-5 body" style={{ fontSize: "1.1rem", lineHeight: 1.8, maxWidth: "62ch" }}>
              {app.intro.map((para) => <p key={para.slice(0, 40)}>{para}</p>)}
            </div>
          </div>
          <aside className="card-outline p-6 md:p-7" aria-label={`${app.shortName} key facts`}>
            <p className="eyebrow mb-4">Key facts</p>
            <dl className="small">
              {facts.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-6 py-3" style={{ borderTop: "1px solid var(--line)" }}>
                  <dt style={{ color: "var(--muted)" }}>{label}</dt>
                  <dd className="text-right" style={{ fontWeight: 650, wordBreak: "break-word" }}>{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* ── Screenshots ─── */}
      <section className="section-sm">
        <div className="wrap flex flex-wrap items-baseline justify-between gap-3 mb-6">
          <h2 className="title-3">{`${app.shortName} screenshots`}</h2>
          {!live && <p className="small" style={{ color: "var(--muted)" }}>From a development build. The finished game may look different.</p>}
        </div>
        <div className="wrap">
          <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
            {app.screenshots.map((shot, i) => (
              <div key={shot.src} className="shrink-0 w-[200px] sm:w-[220px] rounded-[20px] overflow-hidden" style={{ background: "var(--card)" }}>
                <Image
                  src={shot.src} alt={shot.alt} width={540} height={1200}
                  loading={i < 3 ? "eager" : "lazy"} className="w-full h-auto" sizes="220px"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ─── */}
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Features" title="What makes" accent={`${app.shortName} different?`} />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
            {app.features.map((feature, i) => (
              <Reveal key={feature.title} delay={(i % 3) * 80}>
                <div className="card p-7 h-full">
                  <span className={`icon-chip ${FEATURE_CHIPS[i % FEATURE_CHIPS.length]}`}>
                    <Icon name={FEATURE_ICONS[i % FEATURE_ICONS.length]} size={22} />
                  </span>
                  <h3 className="mt-6" style={{ fontSize: "1.2rem", fontWeight: 750, letterSpacing: "-0.03em" }}>{feature.title}</h3>
                  <p className="body small mt-2" style={{ lineHeight: 1.75 }}>{feature.body}</p>
                  {feature.bullets && (
                    <ul className="mt-4 flex flex-col gap-2 small">
                      {feature.bullets.map((b) => (
                        <li key={b} className="flex gap-2.5 items-start body">
                          <span className="mt-[3px] shrink-0" style={{ color: "var(--brand)" }}><Icon name="check" size={15} /></span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery (e.g. a game's worlds) ─── */}
      {app.gallery && (
        <section className="section bg-soft">
          <div className="wrap">
            <SectionHead eyebrow="Worlds" title={app.gallery.title} accent="Can you spot them all?" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
              {app.gallery.items.map((item) => (
                <figure key={item.src}>
                  <div className="world-card relative aspect-square">
                    <Image src={item.src} alt={item.alt} fill sizes="(max-width: 768px) 50vw, 280px" className="object-cover" loading="lazy" />
                  </div>
                  <figcaption className="mt-3" style={{ fontWeight: 700, letterSpacing: "-0.02em" }}>{item.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FAQ ─── */}
      <section id="faq" className="section hairline" style={{ scrollMarginTop: 72 }}>
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHead eyebrow="FAQ" title={`${app.shortName}`} accent="questions, answered." />
            <p className="body mt-6">Still curious?</p>
            <div className="mt-2"><TextLink href="/support" brand>Visit Support &amp; FAQ</TextLink></div>
          </div>
          <FaqList items={app.faq} openFirst />
        </div>
      </section>

      {/* ── Related reading ─── */}
      {relatedPosts.length > 0 && (
        <section className="section bg-soft">
          <div className="wrap">
            <SectionHead eyebrow="From the blog" title="Read more about" accent={`${app.shortName}.`} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 mt-12">
              {relatedPosts.map((post) => <BlogCard key={post.slug} post={post} />)}
            </div>
          </div>
        </section>
      )}

      {/* ── More games ─── */}
      {otherApps.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <SectionHead eyebrow={`More from ${STUDIO_NAME}`} title="You might" accent="also like." />
              <div className="shrink-0"><ButtonLink href="/apps" size="sm" variant="light">All games</ButtonLink></div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              {otherApps.map((other) => <AppTile key={other.id} app={other} />)}
            </div>
          </div>
        </section>
      )}

      {/* ── Closing CTA ─── */}
      <section className="wrap pb-24 pt-8">
        <div className="relative overflow-hidden rounded-[32px] p-8 md:p-14 md:min-h-[280px] flex flex-col md:flex-row md:items-center justify-between gap-8" style={{ background: "var(--navy)" }}>
          <Image src="/art/dusk.jpg" alt="" fill sizes="1180px" className="object-cover object-[85%_center]" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(11,22,49,0.92) 0%, rgba(11,22,49,0.7) 45%, rgba(11,22,49,0.1) 80%)" }} aria-hidden="true" />
          <div className="relative flex items-center gap-5">
            <Image src={app.iconUrl} alt="" width={72} height={72} className="rounded-[18px] shrink-0" />
            <div>
              <p className="eyebrow" style={{ color: "#9fb0d8" }}>{live ? "Free on Google Play" : "Coming soon to Google Play"}</p>
              <p className="mt-2" style={{ color: "#fff", fontFamily: "var(--font-display)", fontWeight: 760, fontSize: "clamp(1.5rem, 3vw, 2.2rem)", letterSpacing: "-0.04em", lineHeight: 1.15 }}>
                {live ? `Get ${app.shortName} today.` : `Be first to play ${app.shortName}.`}
              </p>
            </div>
          </div>
          <div className="relative self-start md:self-auto">
            <StoreButton app={app} label={live ? "Download free" : "Notify me"} inverse />
          </div>
        </div>
      </section>
    </>
  );
}
