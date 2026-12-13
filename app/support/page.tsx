import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumb, FaqList, Icon, JsonLd, SectionHead, faqSchema } from "../../components/ui";
import { getAllApps } from "../../data/apps";
import { SITE_URL, STUDIO_NAME, SUPPORT_EMAIL } from "../../lib/studio";

const URL = `${SITE_URL}/support`;
const TITLE = "Support & FAQ — Help for Daymark Tower Games";
const DESCRIPTION = "Help for Daymark Tower games: common questions about Inkyzoo, how to report a bug and how to reach the studio.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: STUDIO_NAME, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title: "Daymark Tower Support & FAQ", description: DESCRIPTION },
};

const faqItems = [
  {
    q: "How do I play Inkyzoo?",
    a: "Each level tells you which animal to find, for example 9 cows. Pinch to zoom, drag to look around the drawing and tap an animal when you spot it. It pops into colour and counts toward your goal. Find them all to clear the level.",
  },
  {
    q: "I tapped an animal and it didn't count. Why?",
    a: "Taps that are part of a pinch or a drag are ignored on purpose, so zooming never costs you a heart. Lift your fingers, then tap once on the animal. Taps also snap to the nearest animal when you are close enough.",
  },
  {
    q: "What happens when I run out of hearts?",
    a: "You have three soft hearts. A wrong tap costs one, and they refill on their own after a short pause without mistakes. You can always keep playing; you will never be forced to watch an ad to continue.",
  },
  {
    q: "How do hints work?",
    a: "Use a Lens to show where an animal is hiding; the camera glides there so the ring is never stuck under the game's buttons. You earn more Lenses by clearing boss levels.",
  },
  {
    q: "Which devices can I play Inkyzoo on?",
    a: "Android phones and tablets, through Google Play, first. iOS (iPhone and iPad) follows after the Android launch. Once installed, the game plays without an internet connection.",
  },
  {
    q: "Will my progress be saved if I uninstall?",
    a: "Progress is stored on your phone, so uninstalling the game or clearing its data will reset it. Cloud save is on our list for a later update.",
  },
  {
    q: "I found a bug — how do I report it?",
    a: `Email ${SUPPORT_EMAIL} with your device model, Android version, game version (Settings → About) and what happened. Screenshots or a short screen recording help a lot. We reply to every report.`,
  },
  {
    q: "I have an idea for a game or feature.",
    a: `We would love to hear it. Email ${SUPPORT_EMAIL}. Many of our design decisions start with a player message.`,
  },
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home",    item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Support", item: URL },
  ],
};

export default function Support() {
  const apps = getAllApps();
  return (
    <>
      <JsonLd data={[faqSchema(faqItems, `${URL}/#faq`), breadcrumbSchema]} />

      <section className="relative overflow-hidden">
        <div
          className="absolute inset-x-0 top-0 h-[420px] pointer-events-none"
          style={{ background: "radial-gradient(60% 70% at 50% 0%, var(--bg-tint) 0%, transparent 70%)" }}
          aria-hidden="true"
        />
        <div className="wrap relative pt-10 md:pt-14 pb-12">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Support" }]} />
          <SectionHead
            as="h1"
            eyebrow="Support & FAQ"
            title="How can we"
            accent="help you today?"
            lead="Help with our games: how to play, fixing problems, and the quickest way to reach a real person at the studio."
          />
        </div>
      </section>

      {/* Per-game help */}
      <section className="wrap pb-6">
        <p className="eyebrow mb-4">Help by game</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {apps.map((app) => (
            <Link key={app.id} href={`/apps/${app.id}#faq`} className="card flex flex-col items-start gap-3 p-4">
              <Image src={app.iconUrl} alt="" width={44} height={44} className="rounded-[12px]" />
              <span style={{ fontWeight: 720, letterSpacing: "-0.02em" }}>{app.shortName}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr] items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHead eyebrow="Common questions" title="Quick" accent="answers." />
            <div className="card mt-8 p-6" style={{ background: "var(--bg-tint)" }}>
              <span className="icon-chip chip-pink"><Icon name="mail" size={22} /></span>
              <p className="mt-5" style={{ fontWeight: 750, fontSize: "1.15rem", letterSpacing: "-0.02em" }}>Still need help?</p>
              <p className="small body mt-1 mb-5">
                Email us your device model, Android version and game version. We read every message.
              </p>
              <a href={`mailto:${SUPPORT_EMAIL}`} className="btn btn-dark btn-chip btn-sm">
                <span>{SUPPORT_EMAIL}</span>
                <span className="chip"><Icon name="arrow-up-right" size={15} /></span>
              </a>
            </div>
          </div>
          <FaqList items={faqItems} openFirst />
        </div>
      </section>
    </>
  );
}
