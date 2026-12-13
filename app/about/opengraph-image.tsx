import { ogCard, OG_SIZE } from "../../lib/og";

export const runtime     = "edge";
export const alt         = "About Daymark Tower — independent mobile game studio";
export const size        = OG_SIZE;
export const contentType = "image/png";

export default function OgImage() {
  return ogCard({ eyebrow: "About the studio", title: "About Daymark Tower", subtitle: "Cozy, fair puzzle games for Android, from a small independent studio.", path: "/about" });
}
