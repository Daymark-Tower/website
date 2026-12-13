import Link from "next/link";
import Logo from "./Logo";
import { getAllApps } from "../data/apps";
import { ABOUT, FOUNDED, PLAY_DEV_URL, SUPPORT_EMAIL } from "../lib/studio";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer w-full overflow-hidden">
      <div className="wrap pt-20 pb-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <Link href="/" className="inline-block mb-5" aria-label="Daymark Tower Games home">
              <Logo onDark />
            </Link>
            <p style={{ maxWidth: 320, lineHeight: 1.7 }}>{ABOUT}</p>
            <p className="mt-5 flex items-center gap-2 small" style={{ color: "#8792ad" }}>
              <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: "#ff7b5e" }} />
              Independent mobile game studio · since {FOUNDED}
            </p>
          </div>

          <div>
            <p className="eyebrow mb-5">Our games</p>
            <ul className="flex flex-col gap-3">
              {getAllApps().map((app) => (
                <li key={app.id}>
                  <Link href={`/apps/${app.id}`}>{app.shortName}</Link>
                  {app.status === "coming-soon" && <span className="small" style={{ color: "#8792ad" }}> · soon</span>}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5">Explore</p>
            <ul className="flex flex-col gap-3">
              <li><Link href="/apps">All games</Link></li>
              <li><Link href="/blog">Devlog</Link></li>
              <li><Link href="/about">The studio</Link></li>
              <li><Link href="/support">Support &amp; FAQ</Link></li>
              {PLAY_DEV_URL && <li><a href={PLAY_DEV_URL} target="_blank" rel="noopener noreferrer">Google Play ↗</a></li>}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5">Say hello</p>
            <ul className="flex flex-col gap-3">
              <li><a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></li>
              <li style={{ color: "#8792ad" }}>We read every message.</li>
            </ul>
          </div>
        </div>

        <div
          className="mt-16 pt-6 flex flex-col sm:flex-row justify-between gap-4 small"
          style={{ borderTop: "1px solid #1c2847", color: "#8792ad" }}
        >
          <span>&copy; {year} Daymark Tower. All rights reserved.</span>
          <span className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy-policy">Privacy policy</Link>
            <Link href="/support">Support</Link>
            {/* A plain <a>: the sitemap is a static file, not a route Link can prefetch */}
            <a href="/sitemap.xml">Sitemap</a>
            <a href="/feed.xml">RSS</a>
            <a href="/llms.txt">llms.txt</a>
          </span>
        </div>
      </div>

      <div className="wrap" aria-hidden="true">
        <div className="wordmark -mb-[0.12em]">Daymark</div>
      </div>
    </footer>
  );
}
