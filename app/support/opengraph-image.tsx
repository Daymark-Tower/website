import { ogCard, OG_SIZE } from "../../lib/og";

export const runtime     = "edge";
export const alt         = "Daymark Tower support and FAQ";
export const size        = OG_SIZE;
export const contentType = "image/png";

export default function OgImage() {
  return ogCard({ eyebrow: "Support & FAQ", title: "How can we help?", subtitle: "Answers for every Daymark Tower game, and a real person behind the inbox.", path: "/support" });
}
