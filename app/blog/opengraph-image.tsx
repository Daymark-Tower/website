import { ogCard, OG_SIZE } from "../../lib/og";

export const runtime     = "edge";
export const alt         = "Daymark Tower blog — devlogs and studio notes";
export const size        = OG_SIZE;
export const contentType = "image/png";

export default function OgImage() {
  return ogCard({ eyebrow: "The blog", title: "Devlogs & studio notes", subtitle: "How we build cozy games, and the rules we hold ourselves to.", path: "/blog" });
}
