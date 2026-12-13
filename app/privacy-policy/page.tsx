import type { Metadata } from "next";
import { Breadcrumb, JsonLd, TextLink } from "../../components/ui";
import { SITE_URL, STUDIO_NAME, SUPPORT_EMAIL } from "../../lib/studio";

const URL = `${SITE_URL}/privacy-policy`;

export const metadata: Metadata = {
  title: { absolute: `Privacy Policy | ${STUDIO_NAME}` },
  description: "How Daymark Tower handles data on this website and in our games.",
  alternates: { canonical: URL },
  /* Legal pages should not appear in search results */
  robots: { index: false, follow: true },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${URL}/#breadcrumb`,
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Privacy Policy", item: URL },
  ],
};

export default function PrivacyPolicy() {
  const updated = "December 14, 2026";
  const mail = <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;

  return (
    <div className="wrap py-10 md:py-14" style={{ maxWidth: 880 }}>
      <JsonLd data={breadcrumbSchema} />
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />

      <p className="eyebrow mb-4">Legal</p>
      <h1 className="display-2">Privacy <span className="accent">policy.</span></h1>
      <p className="small mt-4 mb-12" style={{ color: "var(--muted)" }}>Last updated: {updated}</p>

      <div className="prose" style={{ maxWidth: "none" }}>
        <p>
          Daymark Tower (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) makes mobile games. This policy
          explains what information this website and our games handle, and why. The short version: we collect as
          little as we can, we never sell your data, and we tell you before that changes.
        </p>

        <h2>1. This website</h2>
        <p>
          This website does not use advertising, analytics or tracking cookies, and it has no accounts or sign-up
          forms. Your light or dark theme choice is saved in your own browser&rsquo;s local storage and never sent to
          us. Our hosting provider may keep standard server logs (such as IP address, browser type and the page
          requested) for security and reliability.
        </p>
        <p>
          If you email us, we receive your email address and whatever you write, and we use it only to reply.
        </p>

        <h2>2. Our games</h2>
        <p>
          Each game has its own section below. Before a game is released, we will list here exactly what it collects,
          matching the Data safety section of its Google Play listing. Where a game&rsquo;s section says something
          different from the general terms, the game&rsquo;s section applies.
        </p>

        <h3>Find Hidden Animals: Inkyzoo</h3>
        <p>
          <strong>Inkyzoo is in development and not yet released.</strong> Your progress (levels, stars, coins and
          settings) is stored on your device. The first version is planned with no ads and no account. If we add
          crash reporting, analytics or optional rewarded ads before or after launch, we will describe them in this
          section first.
        </p>

        <h2>3. Children</h2>
        <p>
          Our games are made to be enjoyed by all ages. We do not knowingly collect personal information from
          children. If you believe a child has sent us personal information, contact {mail} and we will delete it.
        </p>

        <h2>4. Third-party services</h2>
        <p>
          Our games are distributed through Google Play, which handles downloads, payments and reviews under{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Google&rsquo;s Privacy Policy
          </a>. We do not sell or share your personal data with anyone else.
        </p>

        <h2>5. Your choices</h2>
        <ul>
          <li>Uninstalling a game deletes the progress it stored on your device.</li>
          <li>You can ask us to delete any email correspondence by writing to {mail}.</li>
        </ul>

        <h2>6. Changes to this policy</h2>
        <p>
          We will post any change on this page with a new &ldquo;last updated&rdquo; date, and update the matching
          game section before a game&rsquo;s behaviour changes.
        </p>

        <h2>7. Contact us</h2>
        <p>Questions about this policy? Email {mail}.</p>
      </div>

      <div className="hairline mt-12 pt-6">
        <TextLink href="/" brand>Back to Daymark Tower</TextLink>
      </div>
    </div>
  );
}
