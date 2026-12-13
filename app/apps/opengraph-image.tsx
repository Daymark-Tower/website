import { ogCard, OG_SIZE } from "../../lib/og";
import { getAllApps } from "../../data/apps";

export const runtime     = "edge";
export const alt         = "Games by Daymark Tower";
export const size        = OG_SIZE;
export const contentType = "image/png";

export default function OgImage() {
  return ogCard({ eyebrow: "Our games", title: "Games by Daymark Tower", subtitle: "Cozy puzzle games, fair from the first tap.", path: "/apps", chips: getAllApps().map((a) => a.shortName) });
}
