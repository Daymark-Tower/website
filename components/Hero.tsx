import Image from "next/image";
import Link from "next/link";
import { ButtonLink, Icon } from "./ui";
import { getAllApps } from "../data/apps";

export default function Hero() {
  const flagship = getAllApps()[0];

  return (
    <section className="wrap pt-5 md:pt-8">
      <div className="hero-card relative overflow-hidden rounded-[28px] md:rounded-[36px]">
        <div className="relative z-10 flex flex-col lg:min-h-[620px] lg:justify-center">
          <div className="p-7 sm:p-10 md:p-14 lg:max-w-[600px]">
            <span className="hero-anim inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.72rem] font-bold uppercase tracking-[0.12em]" style={{ background: "var(--brand)", color: "#fff" }}>
              <Icon name="gamepad" size={14} /> Mobile game studio
            </span>

            <h1 className="display-1 hero-anim hero-delay-1 mt-6" style={{ fontSize: "clamp(2.5rem, 5.6vw, 4.6rem)" }}>
              We make cozy
              <br />
              <span className="accent">mobile games.</span>
            </h1>

            <p className="lead hero-anim hero-delay-2 mt-6" style={{ maxWidth: 500, color: "var(--text)" }}>
              Daymark Tower is an independent game studio. We design, draw and build puzzle and
              hidden-object games for phones and tablets: easy to learn, calm to play and fair from the
              first tap. Our first game, <strong style={{ color: "var(--fg)" }}>Inkyzoo</strong>, is on its way.
            </p>

            <div className="hero-anim hero-delay-3 mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
              <ButtonLink href="/apps">Explore our games</ButtonLink>
              <ButtonLink href={`/apps/${flagship.id}`} variant="light" chip={false}>{`Meet ${flagship.shortName}`}</ButtonLink>
            </div>

            <Link href={`/apps/${flagship.id}`} className="hero-anim hero-delay-4 mt-9 inline-flex items-center gap-3 rounded-[18px] p-2 pr-4" style={{ background: "var(--hero-chip)" }}>
              <Image src={flagship.iconUrl} alt="" width={44} height={44} className="rounded-[12px]" />
              <span className="leading-tight">
                <span className="block small" style={{ fontWeight: 750, color: "var(--fg)" }}>{flagship.title}</span>
                <span className="block small" style={{ color: "var(--muted)" }}>Coming soon to Google Play</span>
              </span>
            </Link>
          </div>

        </div>

        {/* Art: its own block under the text on phones, full-bleed behind it on desktop.
            A game-world map by day, the tower at dusk in dark mode. */}
        <div className="hero-art relative h-[250px] sm:h-[360px] lg:absolute lg:inset-0 lg:h-auto">
          <Image
            src="/art/hero-map.jpg" alt="" fill priority sizes="(max-width: 1180px) 100vw, 1180px"
            className="day-only object-cover object-[85%_55%] lg:object-[92%_center]"
          />
          <Image
            src="/art/dusk.jpg" alt="" fill sizes="(max-width: 1180px) 100vw, 1180px"
            className="night-only object-cover object-[82%_center]"
          />
          <div className="hero-veil absolute inset-0" aria-hidden="true" />
        </div>
        <p className="day-only hero-anim hero-delay-4 absolute right-4 bottom-4 md:right-6 md:bottom-6 hidden sm:inline-flex items-center gap-2 rounded-full px-3.5 py-2 small" style={{ background: "rgba(255,255,255,0.86)", color: "#0f1a33", fontWeight: 700, backdropFilter: "blur(6px)" }}>
          <Icon name="search" size={16} /> Can you spot the five hiding animals?
        </p>
      </div>
    </section>
  );
}
