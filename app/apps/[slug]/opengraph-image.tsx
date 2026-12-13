import { ogCard, OG_SIZE } from "../../../lib/og";
import { getAppById, getAllAppIds } from "../../../data/apps";

export const alt         = "A Daymark Tower game";
export const size        = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllAppIds();
}

export default async function AppOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const app = getAppById(slug);
  return ogCard({
    eyebrow: app?.genre ?? "Game",
    title: app?.title ?? "Daymark Tower",
    subtitle: app?.tagline,
    path: `/apps/${slug}`,
    chips: app ? [app.status === "live" ? "Free on Google Play" : "Coming soon to Google Play"] : [],
  });
}
