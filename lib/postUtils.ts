/**
 * Pure utility functions — no Node.js APIs.
 * Safe to import in both Server and Client components.
 */

/** Format a date string like "May 20, 2026" */
export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** Category → CSS class suffix */
export function categoryClass(cat: string): string {
  switch (cat) {
    case "Devlog":         return "cat-game-dev";
    case "Design":         return "cat-updates";
    case "Tips & Tricks":  return "cat-tips";
    case "Studio News":    return "cat-studio-news";
    default:               return "badge-default";
  }
}
