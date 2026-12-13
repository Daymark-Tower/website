import type { MetadataRoute } from "next";

/**
 * Web app manifest — served at /manifest.webmanifest and linked automatically.
 * Gives mobile crawlers and "add to home screen" a proper name, icons and theme.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Daymark Tower — Mobile Game Studio",
    short_name: "Daymark Tower",
    description:
      "Cozy, fair puzzle games for Android from independent studio Daymark Tower, starting with Inkyzoo: Find Hidden Animals.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#12224a",
    theme_color: "#12224a",
    lang: "en-US",
    dir: "ltr",
    categories: ["games", "entertainment"],
    icons: [
      { src: "/daymark-logo-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/daymark-logo.png",     sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}
