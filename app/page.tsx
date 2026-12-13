import type { Metadata } from "next";
import Image from "next/image";
import Hero from "../components/Hero";
import { StatusPill, StoreButton } from "../components/AppCard";
import BlogCard from "../components/BlogCard";
import Reveal from "../components/Reveal";
import { ButtonLink, FaqList, Icon, JsonLd, SectionHead, TextLink, faqSchema } from "../components/ui";
import { getAllApps, getLiveApps } from "../data/apps";
import { softwareApplicationSchema, appListSchema } from "../lib/appSchema";
import { getAllPosts } from "../lib/posts";
import { GENRES, HOME_FAQ, PIPELINE, PRINCIPLES, SITE_URL, STUDIO_NAME, WORK_EMAIL, notifyHref, playtestHref } from "../lib/studio";

const TITLE = "Daymark Tower — Independent Mobile Game Studio | Inkyzoo Coming Soon";
const DESCRIPTION =
  "Daymark Tower is an independent mobile game studio making cozy puzzle and hidden-object games for Android and iOS. Our first game, Inkyzoo: Find Hidden Animals, is coming soon.";

export const metadata: Metadata = {
  /* Use absolute to bypass layout template — avoids "Daymark Tower | Daymark Tower" */
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: SITE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: SITE_URL, siteName: STUDIO_NAME, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const APPS = getAllApps();
const FLAGSHIP = APPS[0];

/* Studio at a glance — a game studio's numbers, not an app catalogue's */
const STUDIO_STATS = [
  { value: String(APPS.length), label: "game in development",  note: FLAGSHIP.shortName },
  { value: "200",               label: "levels at launch",     note: "in 8 worlds" },
  { value: "2",                 label: "platforms",            note: "Android first, iOS next" },
  { value: "0",                 label: "forced ads",           note: "ever" },
];

/* Inkyzoo at a glance — numbers from the level pack plan */
const GAME_FACTS = [
  { icon: "star" as const,   chip: "chip-amber", value: "200", label: "levels" },
  { icon: "map" as const,    chip: "chip-blue",  value: "8",   label: "worlds" },
  { icon: "search" as const, chip: "chip-pink",  value: "12",  label: "animals" },
  { icon: "shield" as const, chip: "chip-green", value: "0",   label: "ads at launch" },
];

export default function Home() {
  const latestPosts = getAllPosts().slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          ...getLiveApps().map(softwareApplicationSchema),
          appListSchema(APPS, `${SITE_URL}/#apps`),
          faqSchema(HOME_FAQ, `${SITE_URL}/#faq`),
        ]}
      />

      <Hero />

      {/* ── Studio stats ─── */}
      <section className="wrap">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 py-10 md:py-12">
          {STUDIO_STATS.map((s) => (
            <div key={s.label} className="flex flex-col">
              <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.2rem, 5vw, 3.2rem)", fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1 }}>
                {s.value}<span style={{ color: "var(--brand)" }} aria-hidden="true">.</span>
              </p>
              <p className="mt-2" style={{ fontWeight: 750, letterSpacing: "-0.02em" }}>{s.label}</p>
              <p className="small" style={{ color: "var(--muted)" }}>{s.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── What we make ─── */}
      <section className="section-sm pb-20 md:pb-28">
        <div className="wrap">
          <Reveal>
            <SectionHead
              align="center"
              eyebrow="What we make"
              title="Games for phones and tablets,"
              accent="made to be played every day."
              lead="We are a small studio focused on casual games: quick to learn, calm to play and deep enough to come back to."
            />
          </Reveal>
          <div className="grid gap-3 sm:gap-5 grid-cols-2 lg:grid-cols-4 mt-10 sm:mt-14">
            {GENRES.map((g, i) => (
              <Reveal key={g.title} delay={i * 80}>
                <div className="promise-card h-full flex flex-col" style={{ border: "1px solid var(--line)" }}>
                  <Image src={g.image} alt="" width={560} height={560} className="w-full h-auto" sizes="(max-width: 1024px) 50vw, 280px" />
                  <div className="px-4 pb-5 sm:px-6 sm:pb-7 -mt-2">
                    <h3 className="title text-[1rem] sm:text-[1.15rem]" style={{ fontWeight: 750, letterSpacing: "-0.02em", lineHeight: 1.25 }}>{g.title}</h3>
                    <p className="mt-1.5 sm:mt-2 text-[0.82rem] sm:text-[0.9rem]" style={{ lineHeight: 1.6 }}>{g.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Flagship game ─── */}
      <section id="games" className="section bg-tint" style={{ scrollMarginTop: 72 }}>
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.1fr] items-center">
          <Reveal direction="left">
            <div className="flex items-center gap-4 mb-7">
              <Image src={FLAGSHIP.iconUrl} alt={`${FLAGSHIP.shortName} icon`} width={76} height={76} className="rounded-[20px]" style={{ boxShadow: "0 12px 30px rgba(15, 26, 51, 0.18)" }} />
              <div className="flex flex-col items-start gap-2">
                <p className="eyebrow">Our first game</p>
                <StatusPill app={FLAGSHIP} />
              </div>
            </div>
            <h2 className="display-2">{FLAGSHIP.title}</h2>
            <p className="lead mt-5" style={{ maxWidth: 540 }}>{FLAGSHIP.description}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-9" style={{ maxWidth: 560 }}>
              {GAME_FACTS.map((f) => (
                <div key={f.label} className="rounded-[20px] p-4 flex flex-col" style={{ background: "var(--surface)", border: "1px solid var(--line)" }}>
                  <span className={`icon-chip ${f.chip} mb-3`} style={{ width: "2.2rem", height: "2.2rem", borderRadius: 11 }}><Icon name={f.icon} size={17} /></span>
                  <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.6rem, 3vw, 2.1rem)", fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1 }}>{f.value}</p>
                  <p className="small mt-1.5" style={{ color: "var(--muted)", lineHeight: 1.3 }}>{f.label}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-9">
              <StoreButton app={FLAGSHIP} />
              <TextLink href={`/apps/${FLAGSHIP.id}`}>{`Explore ${FLAGSHIP.shortName}`}</TextLink>
            </div>
          </Reveal>

          <Reveal direction="right" delay={80}>
            <div className="flex justify-center gap-3 sm:gap-5">
              {FLAGSHIP.screenshots.slice(0, 3).map((shot, i) => (
                <div
                  key={shot.src}
                  className="rounded-[20px] sm:rounded-[24px] overflow-hidden w-[31%] max-w-[200px]"
                  style={{
                    border: "4px solid var(--navy)",
                    boxShadow: "0 24px 50px rgba(15, 26, 51, 0.22)",
                    transform: i === 1 ? "translateY(-18px)" : "translateY(14px)",
                  }}
                >
                  <Image src={shot.src} alt={shot.alt} width={540} height={1200} className="w-full h-auto" sizes="(max-width: 640px) 31vw, 200px" />
                </div>
              ))}
            </div>
            <p className="small text-center mt-10" style={{ color: "var(--muted)" }}>Development build. The finished game may look different.</p>
          </Reveal>
        </div>
      </section>

      {/* ── Worlds strip ─── */}
      {FLAGSHIP.gallery && (
        <section className="section">
          <div className="wrap">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <SectionHead
                eyebrow="Inside Inkyzoo"
                title={FLAGSHIP.gallery.title}
                accent="and a lot hiding in them."
                lead="Every level is one huge hand-made drawing. Zoom in, look around and tap the animals hiding in the crowd."
              />
              <div className="shrink-0"><ButtonLink href={`/apps/${FLAGSHIP.id}`} size="sm" variant="light">See the game</ButtonLink></div>
            </div>
          </div>
          <div className="wrap">
            <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar snap-x snap-mandatory">
              {FLAGSHIP.gallery.items.map((w, i) => (
                <figure key={w.src} className="shrink-0 w-[70vw] max-w-[260px] snap-start">
                  <div className="world-card relative aspect-square">
                    <Image src={w.src} alt={w.alt} fill sizes="260px" className="object-cover" loading={i < 4 ? "eager" : "lazy"} />
                  </div>
                  <figcaption className="mt-3 flex items-center gap-2" style={{ fontWeight: 700, letterSpacing: "-0.02em" }}>
                    <span className="small" style={{ color: "var(--brand)", fontWeight: 800 }}>{String(i + 1).padStart(2, "0")}</span>
                    {w.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── How we build games ─── */}
      <section className="section bg-soft">
        <div className="wrap">
          <Reveal>
            <SectionHead
              eyebrow="How we build games"
              title="From a sketch"
              accent="to your home screen."
              lead="Every Daymark Tower game goes through the same five steps, and the playtest step loops until the game feels fair."
            />
          </Reveal>
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PIPELINE.map((step, i) => (
              <Reveal key={step.title} delay={i * 70}>
                <li className="card h-full p-5 sm:p-6 flex gap-4 sm:block" style={{ background: "var(--surface)", border: "1px solid var(--line)" }}>
                  <div className="flex sm:items-center justify-between shrink-0">
                    <span className="icon-chip chip-pink"><Icon name={step.icon} size={22} /></span>
                    <span className="hidden sm:inline" style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.6rem", color: "var(--line)", letterSpacing: "-0.04em" }}>{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="sm:mt-5" style={{ fontWeight: 750, fontSize: "1.1rem", letterSpacing: "-0.02em" }}>
                      <span className="sm:hidden" style={{ color: "var(--brand)" }}>{`${i + 1}. `}</span>{step.title}
                    </h3>
                    <p className="body small mt-1" style={{ lineHeight: 1.65 }}>{step.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Player promises ─── */}
      <section id="about" className="section navy-band" style={{ scrollMarginTop: 72 }}>
        <div className="wrap">
          <Reveal>
            <SectionHead
              eyebrow="Our player promises"
              title="Games you can"
              accent="steer by."
              lead={<span style={{ color: "#b9c3dc" }}>A daymark is a striped tower sailors use to find their way in daylight. It is easy to spot, it stays put and it never misleads. Every game we ship keeps these four promises.</span>}
            />
          </Reveal>
          <ol className="mt-10 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.n} delay={i * 80}>
                <li className="promise-card h-full flex flex-col">
                  <Image src={p.image} alt="" width={560} height={560} className="w-full h-auto" sizes="(max-width: 1024px) 50vw, 280px" />
                  <div className="px-4 pb-5 sm:px-6 sm:pb-7 -mt-2">
                    <p className="eyebrow" style={{ color: "#d4422a" }}>{p.n}</p>
                    <p className="title mt-1.5 sm:mt-2 text-[1rem] sm:text-[1.15rem]" style={{ fontWeight: 750, letterSpacing: "-0.02em", lineHeight: 1.25 }}>{p.title}</p>
                    <p className="mt-1.5 sm:mt-2 text-[0.82rem] sm:text-[0.9rem]" style={{ lineHeight: 1.6 }}>{p.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Platforms + work with us ─── */}
      <section className="section">
        <div className="wrap grid gap-5 lg:grid-cols-2">
          <Reveal>
            <div className="card h-full p-5 sm:p-7 md:p-10">
              <p className="eyebrow mb-3">Where to play</p>
              <h2 className="title-3" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)" }}>Android first, then iOS.</h2>
              <p className="body mt-3">Our games are built for phones and tablets and play offline once installed.</p>
              <ul className="mt-7 grid gap-3">
                {[
                  { icon: "play" as const,   name: "Google Play",       note: "Android phones & tablets", status: "Coming soon", cls: "status-pill" },
                  { icon: "phone" as const,  name: "App Store",         note: "iPhone & iPad",            status: "Later",       cls: "tag" },
                  { icon: "wifi-off" as const, name: "Offline play",    note: "No connection needed to play", status: "Built in", cls: "tag tag-green" },
                ].map((p) => (
                  <li key={p.name} className="flex items-center gap-4 rounded-[18px] p-4" style={{ background: "var(--surface)", border: "1px solid var(--line)" }}>
                    <span className="icon-chip chip-blue shrink-0"><Icon name={p.icon} size={20} /></span>
                    <span className="flex-1 min-w-0">
                      <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <span style={{ fontWeight: 750, letterSpacing: "-0.02em" }}>{p.name}</span>
                        <span className={p.cls}>{p.cls === "status-pill" && <span className="dot" aria-hidden="true" />}{p.status}</span>
                      </span>
                      <span className="block small" style={{ color: "var(--muted)" }}>{p.note}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="card h-full p-5 sm:p-7 md:p-10" style={{ background: "var(--bg-tint)" }}>
              <p className="eyebrow mb-3">Play with us</p>
              <h2 className="title-3" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)" }}>Playtest, publish or create with us.</h2>
              <p className="body mt-3">We are a small team and we love hearing from people who care about good casual games.</p>
              <ul className="mt-7 grid gap-3">
                {[
                  { icon: "gamepad" as const, title: "Playtesters",           body: "Try Inkyzoo before launch and tell us what feels off.", href: playtestHref(FLAGSHIP.shortName), cta: "Join the playtest" },
                  { icon: "rocket" as const,  title: "Publishers & partners", body: "Interested in our games? Let's talk.",                href: `mailto:${WORK_EMAIL}?subject=${encodeURIComponent("Publishing / partnership")}`, cta: "Get in touch" },
                  { icon: "brush" as const,   title: "Artists & sound",       body: "Illustrators, animators and sound designers welcome.", href: `mailto:${WORK_EMAIL}?subject=${encodeURIComponent("Working with Daymark Tower")}`, cta: "Say hello" },
                ].map((w) => (
                  <li key={w.title}>
                    <a href={w.href} className="group flex items-center gap-4 rounded-[18px] p-4" style={{ background: "var(--surface)", border: "1px solid var(--line)" }}>
                      <span className="icon-chip chip-pink shrink-0"><Icon name={w.icon} size={20} /></span>
                      <span className="flex-1 min-w-0">
                        <span className="block" style={{ fontWeight: 750, letterSpacing: "-0.02em" }}>{w.title}</span>
                        <span className="block small" style={{ color: "var(--muted)" }}>{w.body}</span>
                      </span>
                      <span className="arrow-dot" aria-label={w.cta}><Icon name="arrow-up-right" size={16} /></span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Devlog ─── */}
      {latestPosts.length > 0 && (
        <section className="section bg-soft">
          <div className="wrap">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <SectionHead eyebrow="Devlog" title="Behind the scenes" accent="of our games." />
              <div className="shrink-0"><ButtonLink href="/blog" size="sm" variant="light">All devlog posts</ButtonLink></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
              {latestPosts.map((post, i) => (
                <Reveal key={post.slug} delay={i * 90}>
                  <BlogCard post={post} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FAQ ─── */}
      <section id="faq" className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHead eyebrow="Questions" title="Good to know" accent="about our games." />
            <p className="body mt-6">Have a specific question?</p>
            <div className="mt-2"><TextLink href="/support" brand>Visit Support &amp; FAQ</TextLink></div>
          </div>
          <FaqList items={HOME_FAQ} openFirst />
        </div>
      </section>

      {/* ── Closing CTA ─── */}
      <section className="wrap pb-24">
        <div className="rounded-[28px] md:rounded-[32px] p-7 sm:p-8 md:p-14 md:min-h-[300px] flex flex-col md:flex-row md:items-center justify-between gap-8 relative overflow-hidden" style={{ background: "var(--navy)" }}>
          <Image src="/art/dusk.jpg" alt="" fill sizes="1180px" className="object-cover object-[85%_center]" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(11,22,49,0.94) 0%, rgba(11,22,49,0.72) 50%, rgba(11,22,49,0.15) 85%)" }} aria-hidden="true" />
          <div className="flex items-center gap-5 relative">
            <Image src={FLAGSHIP.iconUrl} alt="" width={72} height={72} className="shrink-0 rounded-[18px]" style={{ boxShadow: "0 12px 30px rgba(0,0,0,0.35)" }} />
            <div>
              <p className="eyebrow" style={{ color: "#9fb0d8" }}>Launching soon on Google Play</p>
              <p className="mt-2" style={{ color: "#fff", fontFamily: "var(--font-display)", fontWeight: 760, fontSize: "clamp(1.5rem, 3vw, 2.2rem)", letterSpacing: "-0.04em", lineHeight: 1.15 }}>
                {`Be first to play ${FLAGSHIP.shortName}.`}
              </p>
              <p className="small mt-1" style={{ color: "#b9c3dc" }}>Send us a note and we will email you once, on launch day.</p>
            </div>
          </div>
          <a href={notifyHref(FLAGSHIP.shortName)} className="btn btn-chip self-start md:self-auto relative" style={{ background: "#fff", color: "#0f1a33" }}>
            <span>Notify me</span>
            <span className="chip"><Icon name="bell" size={16} /></span>
          </a>
        </div>
      </section>
    </>
  );
}
