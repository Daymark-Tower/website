import Link from "next/link";
import Image from "next/image";
import type { AppEntry } from "../lib/types";
import { notifyHref } from "../lib/studio";
import { Icon } from "./ui";

/* Soft tint behind each app's artwork, keyed by the entry's accent */
export const TINT: Record<AppEntry["accent"], string> = {
  blue:  "var(--chip-blue-bg)",
  green: "var(--chip-green-bg)",
  amber: "var(--chip-amber-bg)",
};

export function StatusPill({ app }: { app: AppEntry }) {
  return app.status === "live" ? (
    <span className="tag tag-green">On Google Play</span>
  ) : (
    <span className="status-pill"><span className="dot" aria-hidden="true" />Coming soon</span>
  );
}

/** Google Play button for a live app, "tell me when it launches" for an upcoming one */
export function StoreButton({ app, size, label, inverse }: { app: AppEntry; size?: "sm"; label?: string; /** white button for navy panels */ inverse?: boolean }) {
  const cls = `btn ${inverse ? "" : "btn-dark"} btn-chip ${size === "sm" ? "btn-sm" : ""}`;
  const style = inverse ? { background: "#fff", color: "#0f1a33" } : undefined;
  if (app.status === "live" && app.playStoreUrl) {
    return (
      <a href={app.playStoreUrl} target="_blank" rel="noopener noreferrer" className={cls} style={style}>
        <span>{label ?? "Get it on Google Play"}</span>
        <span className="chip"><Icon name="arrow-up-right" size={size === "sm" ? 15 : 16} /></span>
      </a>
    );
  }
  return (
    <a href={notifyHref(app.shortName)} className={cls} style={style}>
      <span>{label ?? "Notify me at launch"}</span>
      <span className="chip"><Icon name="bell" size={size === "sm" ? 15 : 16} /></span>
    </a>
  );
}

/** Compact product tile — big icon on a tinted square, name, genre, arrow */
export function AppTile({ app, priority }: { app: AppEntry; priority?: boolean }) {
  return (
    <Link
      href={`/apps/${app.id}`}
      className="group block rounded-[24px] p-3 h-full"
      style={{ background: "var(--surface)", border: "1px solid var(--line)" }}
    >
      <div
        className="relative rounded-[18px] aspect-square flex items-center justify-center overflow-hidden"
        style={{ background: TINT[app.accent] }}
      >
        <Image
          src={app.iconUrl}
          alt={`${app.title} icon`}
          width={200} height={200}
          className="w-[58%] h-auto rounded-[22%] transition-transform duration-300 group-hover:scale-105"
          style={{ boxShadow: "0 18px 40px rgba(15, 26, 51, 0.18)" }}
          priority={priority}
        />
        <span className="absolute top-3 left-3"><StatusPill app={app} /></span>
      </div>
      <div className="flex items-center justify-between gap-3 px-2 pt-4 pb-2">
        <div className="min-w-0">
          <h3 className="line-clamp-1" style={{ fontSize: "1.08rem", fontWeight: 750, letterSpacing: "-0.03em" }}>
            {app.shortName}
          </h3>
          <p className="small line-clamp-1" style={{ color: "var(--muted)" }}>{app.genre}</p>
        </div>
        <span className="arrow-dot"><Icon name="arrow-up-right" size={16} /></span>
      </div>
    </Link>
  );
}

/** Detailed row card — icon, title, description, facts and both CTAs */
export default function AppCard({ app }: { app: AppEntry }) {
  const href = `/apps/${app.id}`;
  const live = app.status === "live";
  return (
    <article className="card p-6 md:p-7 h-full flex flex-col">
      <div className="flex items-start gap-5">
        <Link href={href} className="shrink-0" aria-label={`${app.title} — details`}>
          <Image
            src={app.iconUrl}
            alt={`${app.title} icon`}
            width={72} height={72}
            className="rounded-[18px]"
            style={{ boxShadow: "0 10px 24px rgba(15, 26, 51, 0.14)" }}
          />
        </Link>
        <div className="min-w-0">
          <p className="eyebrow mb-1.5">{app.genre}</p>
          <h3 className="title-3">
            <Link href={href}>{app.title}</Link>
          </h3>
        </div>
      </div>

      <p className="body mt-5 mb-5 flex-1" style={{ lineHeight: 1.7 }}>{app.description}</p>

      <div className="flex flex-wrap gap-2 mb-6">
        <StatusPill app={app} />
        <span className="tag">Free</span>
        <span className={`tag ${app.containsAds ? "tag-amber" : "tag-green"}`}>
          {app.containsAds ? "Contains ads" : live ? "No ads" : "No ads at launch"}
        </span>
        {app.inAppPurchases && <span className="tag tag-blue">In-app purchases</span>}
        <span className="tag tag-brand">Plays offline</span>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <StoreButton app={app} size="sm" />
        <Link href={href} className="text-link">
          {`About ${app.shortName}`} <Icon name="arrow-right" size={16} />
        </Link>
      </div>
    </article>
  );
}
