import type { Metadata } from "next";
import Reveal from "../../components/Reveal";
import AppCard from "../../components/AppCard";
import { Breadcrumb, Icon, JsonLd, SectionHead } from "../../components/ui";
import { APP_GROUPS, appGroup, getAllApps, getLiveApps } from "../../data/apps";
import { appListSchema, softwareApplicationSchema, SITE } from "../../lib/appSchema";
import { PLAY_DEV_URL, STUDIO_NAME, SUPPORT_EMAIL } from "../../lib/studio";

const APPS = getAllApps();

const TITLE = "Games by Daymark Tower — Cozy Puzzle Games for Android";
const DESCRIPTION =
  "Every Daymark Tower game in one place, starting with Inkyzoo: Find Hidden Animals, a cozy seek-and-find game coming soon to Google Play.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${SITE}/apps` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${SITE}/apps`, siteName: STUDIO_NAME, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const listSchema = appListSchema(APPS, `${SITE}/apps/#apps`);
const appSchemas = getLiveApps().map(softwareApplicationSchema);

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${SITE}/apps/#breadcrumb`,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE },
    { "@type": "ListItem", position: 2, name: "Games", item: `${SITE}/apps` },
  ],
};

export default function AppsIndexPage() {
  const live = getLiveApps().length;
  const upcoming = APPS.length - live;
  const groups = APP_GROUPS.filter((g) => APPS.some((a) => appGroup(a) === g.id));

  return (
    <>
      <JsonLd data={[...appSchemas, listSchema, breadcrumbSchema]} />

      <section className="relative overflow-hidden">
        <div
          className="absolute inset-x-0 top-0 h-[420px] pointer-events-none"
          style={{ background: "radial-gradient(60% 70% at 50% 0%, var(--bg-tint) 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <div className="wrap relative pt-10 md:pt-14 pb-14">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Games" }]} />
          <SectionHead
            as="h1"
            eyebrow="Our games"
            title="Cozy games,"
            accent="made with care."
            lead={
              live > 0
                ? `${live} on Google Play${upcoming > 0 ? ` and ${upcoming} on the way` : ""}. Every one is free to download and fair to play.`
                : "Our first game is in development. Here is what we are building, and what it will be like to play."
            }
          />
        </div>
      </section>

      {groups.map((group) => {
        const groupApps = APPS.filter((a) => appGroup(a) === group.id);
        return (
          <section key={group.id} id={group.id} className="wrap pb-16" style={{ scrollMarginTop: 90 }}>
            <div className="hairline pt-10 mb-8 flex items-center gap-4">
              <span className={`icon-chip ${group.chip}`}><Icon name={group.icon} size={22} /></span>
              <div>
                <h2 className="title-3">{group.title}</h2>
                <p className="small" style={{ color: "var(--muted)" }}>{group.body}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {groupApps.map((app, i) => (
                <Reveal key={app.id} delay={i * 90}>
                  <AppCard app={app} />
                </Reveal>
              ))}
              {/* Placeholder slot so a one-game catalogue reads as "more coming", not "unfinished" */}
              {group.id === "games" && (
                <Reveal delay={groupApps.length * 90}>
                  <div className="h-full rounded-[24px] p-7 flex flex-col justify-between gap-6" style={{ border: "2px dashed var(--line)" }}>
                    <div>
                      <span className="icon-chip chip-blue"><Icon name="map" size={22} /></span>
                      <h3 className="title-3 mt-6">More on the horizon</h3>
                      <p className="body mt-2">We are already sketching what comes after Inkyzoo. Got an idea for a cozy game you would love to play? Tell us.</p>
                    </div>
                    <a href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent("Game idea")}`} className="text-link brand">
                      Share an idea <Icon name="arrow-up-right" size={16} />
                    </a>
                  </div>
                </Reveal>
              )}
            </div>
          </section>
        );
      })}

      {PLAY_DEV_URL && (
        <section className="wrap pb-24">
          <div className="card p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6" style={{ background: "var(--bg-tint)" }}>
            <div>
              <p className="eyebrow mb-2">Developer page</p>
              <p className="title-3">See every Daymark Tower game on Google Play.</p>
            </div>
            <a href={PLAY_DEV_URL} target="_blank" rel="noopener noreferrer" className="btn btn-dark btn-chip self-start md:self-auto">
              <span>Open Google Play</span>
              <span className="chip"><Icon name="arrow-up-right" size={16} /></span>
            </a>
          </div>
        </section>
      )}
    </>
  );
}
