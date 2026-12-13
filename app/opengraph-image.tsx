import { ogCard, OG_SIZE } from "../lib/og";
import { TAGLINE } from "../lib/studio";

export const runtime     = "edge";
export const alt         = "Daymark Tower — cozy mobile game studio";
export const size        = OG_SIZE;
export const contentType = "image/png";

export default function OgImage() {
  return ogCard({ eyebrow: "Mobile game studio", title: "Daymark Tower", subtitle: `${TAGLINE}.`, chips: ["Inkyzoo — coming soon"] });
}
