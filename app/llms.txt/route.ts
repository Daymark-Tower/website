/**
 * /llms.txt — a plain-markdown map of the site for AI assistants and answer
 * engines (https://llmstxt.org). Built from the same data as the pages, so the
 * facts an assistant quotes match what a visitor reads.
 */
import { getAllApps } from "../../data/apps";
import { getAllPosts } from "../../lib/posts";
import { ABOUT, FOUNDED, HOME_FAQ, PLAY_DEV_URL, SITE_URL, STUDIO_NAME, SUPPORT_EMAIL, TAGLINE } from "../../lib/studio";

export const dynamic = "force-static";

export function GET() {
  const apps = getAllApps();
  const posts = getAllPosts();

  const lines: string[] = [
    `# ${STUDIO_NAME}`,
    "",
    `> ${TAGLINE}. ${ABOUT}`,
    "",
    `${STUDIO_NAME} is an independent mobile game studio, founded in ${FOUNDED}.${PLAY_DEV_URL ? ` Google Play developer page: ${PLAY_DEV_URL}.` : ""} Contact: ${SUPPORT_EMAIL}.`,
    "",
    "## Games",
    "",
    ...apps.map((app) => {
      const status = app.status === "live" ? `on Google Play: ${app.playStoreUrl}` : "in development, coming soon to Google Play";
      const ads = app.containsAds ? "contains ads" : app.status === "live" ? "no ads" : "no ads at launch";
      return `- [${app.title}](${SITE_URL}/apps/${app.id}): ${app.tagline} (${app.genre}; free; ${ads}; plays offline; ${app.operatingSystem}; ${status})`;
    }),
    "",
    ...(posts.length > 0
      ? ["## Blog", "", ...posts.map((post) => `- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.description}`), ""]
      : []),
    "## Frequently asked questions",
    "",
    ...HOME_FAQ.flatMap(({ q, a }) => [`### ${q}`, "", a, ""]),
    "## Optional",
    "",
    `- [About ${STUDIO_NAME}](${SITE_URL}/about): who we are, founding year and contact`,
    `- [All games](${SITE_URL}/apps): every game with status, price and ads`,
    `- [Full site text](${SITE_URL}/llms-full.txt): every game page and post in one markdown file`,
    `- [Support & FAQ](${SITE_URL}/support): answers for each game and how to contact the studio`,
    `- [Privacy policy](${SITE_URL}/privacy-policy): how our games handle data`,
    `- [Sitemap](${SITE_URL}/sitemap.xml)`,
    `- [RSS feed](${SITE_URL}/feed.xml): new posts as they are published`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
