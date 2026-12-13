import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { StatusPill } from "../../components/AppCard";
import { Breadcrumb, ButtonLink, FaqList, Icon, JsonLd, SectionHead, faqSchema } from "../../components/ui";
import { getAllApps } from "../../data/apps";
import { ABOUT, FOUNDED, HOME_FAQ, PRINCIPLES, SITE_URL, STUDIO_NAME, SUPPORT_EMAIL, TAGLINE } from "../../lib/studio";

const URL = `${SITE_URL}/about`;
const TITLE = "About Daymark Tower — Independent Mobile Game Studio";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description:
    "Daymark Tower is an independent mobile game studio founded in 2026, making cozy, fair puzzle games for Android. Our first game is Inkyzoo: Find Hidden Animals.",
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: ABOUT, url: URL, siteName: STUDIO_NAME, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title: "About Daymark Tower", description: ABOUT },
};

export default function AboutPage() {
  const apps = getAllApps();

  /* Entity facts — the same answers in prose, in the list below and in the schema */
  const facts: [string, string][] = [
    ["Name", STUDIO_NAME],
    ["What we make", "Mobile puzzle & hidden-object games"],
    ["Team", "Small and independent"],
    ["Founded", FOUNDED],
    ["First game", apps[0].title],
    ["Platforms", "Android first, iOS later"],
    ["Engine", "Unity"],
    ["Contact", SUPPORT_EMAIL],
  ];

  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${URL}/#page`,
    url: URL,
    name: "About Daymark Tower",
    description: ABOUT,
    mainEntity: { "@id": `${SITE_URL}/#organization` },
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${URL}/#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Studio", item: URL },
    ],
  };

  return (
    <>
      <JsonLd data={[aboutSchema, breadcrumbSchema, faqSchema(HOME_FAQ, `${URL}/#faq`)]} />

      <section className="relative overflow-hidden">
        <div
          className="absolute inset-x-0 top-0 h-[460px] pointer-events-none"
          style={{ background: "radial-gradient(60% 70% at 50% 0%, var(--bg-tint) 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <div className="wrap relative pt-10 md:pt-14 pb-16">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Studio" }]} />
          <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] items-start">
            <div>
              <SectionHead as="h1" eyebrow="The studio" title={`${TAGLINE}.`} accent="Made by a small studio." />
              <div className="mt-7 flex flex-col gap-5 body" style={{ fontSize: "1.1rem", lineHeight: 1.8, maxWidth: "62ch" }}>
                <p>
                  <strong>Daymark Tower is an independent mobile game studio, founded in {FOUNDED}.</strong> We design,
                  draw and build cozy puzzle and hidden-object games for phones and tablets: the kind you open for
                  five quiet minutes and close feeling better.
                </p>
                <p>
                  Our first game is <Link href="/apps/inkyzoo" style={{ color: "var(--brand)", fontWeight: 700 }}>Inkyzoo</Link>, a
                  seek-and-find game where cute animals hide in giant hand-made drawings. It launches on Google Play
                  first, with iOS to follow.
                </p>
                <p>
                  The name comes from the sea. A daymark is a striped tower on the coast that sailors steer by in
                  daylight: easy to spot, always in the same place and never misleading. We want players to feel
                  the same way about our games, and about us.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-8">
                <ButtonLink href="/apps">Explore our games</ButtonLink>
                <ButtonLink href={`mailto:${SUPPORT_EMAIL}`} variant="light" chip={false} external>Say hello</ButtonLink>
              </div>
            </div>

            <aside className="card-outline p-6 md:p-7" aria-label="Daymark Tower at a glance">
              <div className="flex items-center gap-3 mb-5">
                <Image src="/brand/badge.png" alt="Daymark Tower badge: a striped tower with a cat peeking out" width={60} height={62} />
                <div>
                  <p style={{ fontFamily: "var(--font-display)", fontWeight: 760, fontSize: "1.15rem", letterSpacing: "-0.03em" }}>{STUDIO_NAME}</p>
                  <p className="small" style={{ color: "var(--muted)" }}>{TAGLINE}</p>
                </div>
              </div>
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
        </div>
      </section>

      <section className="wrap pb-20">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] items-center">
          <figure className="relative rounded-[32px] overflow-hidden aspect-[4/3]" style={{ boxShadow: "0 30px 60px rgba(15, 26, 51, 0.16)" }}>
            <Image
              src="/art/studio.jpg" fill sizes="(max-width: 1024px) 100vw, 640px" className="object-cover"
              alt="Illustration of a cozy studio inside a striped tower: a drawing tablet, animal sketches on the wall and a cat asleep on the desk"
            />
          </figure>
          <div>
            <p className="eyebrow mb-4">Inside the tower</p>
            <h2 className="display-2">A small room,<br /><span className="accent">a big window.</span></h2>
            <p className="body mt-6" style={{ fontSize: "1.1rem", lineHeight: 1.8 }}>
              Every game starts as a sketch and a rough playable prototype. Every scene is drawn by hand,
              every animal gets a dozen poses to hide in, and every level is playtested until it feels fair.
              We are a small team, so we would rather make one game well than many games fast.
            </p>
            <p className="body mt-4" style={{ fontSize: "1.1rem", lineHeight: 1.8 }}>
              And yes, there is usually a cat asleep on the sketchbooks.
            </p>
          </div>
        </div>
      </section>

      <section className="section navy-band">
        <div className="wrap">
          <SectionHead eyebrow="Our player promises" title="Four promises" accent="in every game." />
          <ol className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {PRINCIPLES.map((p) => (
              <li key={p.n} className="promise-card flex flex-col">
                <Image src={p.image} alt="" width={560} height={560} className="w-full h-auto" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px" />
                <div className="px-4 pb-5 sm:px-6 sm:pb-7 -mt-2">
                  <p className="eyebrow" style={{ color: "#d4422a" }}>{p.n}</p>
                  <p className="title mt-1.5 sm:mt-2 text-[1rem] sm:text-[1.15rem]" style={{ fontWeight: 750, letterSpacing: "-0.02em", lineHeight: 1.25 }}>{p.title}</p>
                  <p className="mt-1.5 sm:mt-2 text-[0.82rem] sm:text-[0.9rem]" style={{ lineHeight: 1.6 }}>{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="What we're making" title="Our" accent="games." />
          <ul className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {apps.map((app) => (
              <li key={app.id}>
                <Link href={`/apps/${app.id}`} className="card flex items-center gap-4 p-4 h-full">
                  <Image src={app.iconUrl} alt="" width={56} height={56} className="rounded-[15px] shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p style={{ fontWeight: 750, letterSpacing: "-0.02em" }}>{app.title}</p>
                    <p className="small mb-2" style={{ color: "var(--muted)" }}>{app.highlight}</p>
                    <StatusPill app={app} />
                  </div>
                  <span className="arrow-dot"><Icon name="arrow-up-right" size={16} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section hairline">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHead eyebrow="Questions" title="About" accent="Daymark Tower." />
            <p className="body mt-6">Want to get in touch?</p>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="text-link brand mt-2">{SUPPORT_EMAIL} <Icon name="arrow-up-right" size={16} /></a>
          </div>
          <FaqList items={HOME_FAQ} openFirst />
        </div>
      </section>
    </>
  );
}
