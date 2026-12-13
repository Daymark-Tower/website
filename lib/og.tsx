/**
 * Shared 1200x630 social card for every opengraph-image route, so all cards
 * carry the same navy panel, daymark stripes and wordmark. Edge-safe: no fs.
 */
import { ImageResponse } from "next/og";
import { SITE_HOST } from "./studio";

export const OG_SIZE = { width: 1200, height: 630 };

export function ogCard({
  eyebrow, title, subtitle, path = "", chips = [],
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Shown after the host in the footer, e.g. "/apps/inkyzoo" */
  path?: string;
  chips?: string[];
}) {
  const titleSize = title.length > 48 ? 58 : title.length > 30 ? 68 : 84;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          justifyContent: "space-between", padding: "64px 76px",
          background: "linear-gradient(140deg, #0b1631 0%, #12224a 62%, #1b2f62 100%)",
          fontFamily: "system-ui, sans-serif", position: "relative", overflow: "hidden",
        }}
      >
        {/* Lamp glow, top right */}
        <div style={{
          position: "absolute", top: -180, right: -160, width: 620, height: 620, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,123,94,0.35) 0%, transparent 70%)",
        }} />

        {/* Daymark stripes + eyebrow */}
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div style={{ display: "flex", gap: 8 }}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} style={{ width: 22, height: 8, borderRadius: 4, background: "#e5492e" }} />
            ))}
          </div>
          <div style={{ color: "#9fb0d8", fontSize: 24, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase" }}>
            {eyebrow}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 1040 }}>
          <div style={{ display: "flex", color: "#ffffff", fontSize: titleSize, fontWeight: 800, letterSpacing: -2.5, lineHeight: 1.06 }}>
            {title}
          </div>
          {subtitle && (
            <div style={{ display: "flex", color: "#b9c3dc", fontSize: 30, lineHeight: 1.35 }}>{subtitle}</div>
          )}
          {chips.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 6 }}>
              {chips.map((c) => (
                <div key={c} style={{
                  display: "flex", padding: "8px 22px", borderRadius: 999, fontSize: 21, fontWeight: 700,
                  color: "#ffc3b4", background: "rgba(229,73,46,0.16)", border: "1px solid rgba(229,73,46,0.42)",
                }}>{c}</div>
              ))}
            </div>
          )}
        </div>

        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          borderTop: "1px solid rgba(255,255,255,0.12)", paddingTop: 24,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {/* Tiny tower mark */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 30 }}>
              <div style={{ width: 0, height: 0, borderLeft: "9px solid transparent", borderRight: "9px solid transparent", borderBottom: "10px solid #f6f1e7" }} />
              <div style={{ width: 16, height: 9, background: "#e5492e" }} />
              <div style={{ width: 20, height: 9, background: "#f6f1e7" }} />
              <div style={{ width: 24, height: 9, background: "#e5492e" }} />
            </div>
            <div style={{ color: "#ffffff", fontSize: 28, fontWeight: 800, letterSpacing: -0.5 }}>Daymark Tower</div>
          </div>
          <div style={{ color: "#8792ad", fontSize: 22 }}>{`${SITE_HOST}${path}`}</div>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
