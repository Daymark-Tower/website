/**
 * Studio facts in one place — used by the layout schema, every page, the footer
 * and /llms.txt so every surface (and every AI crawler) reads the same answer.
 */
import type { FaqEntry } from "../components/ui";

/* Live on Vercel; the inbox and Play developer account are still placeholders — see README */
export const SITE_URL = "https://daymarktower.vercel.app";
export const SITE_HOST = "daymarktower.vercel.app";
export const STUDIO_NAME = "Daymark Tower";
export const TAGLINE = "Cozy mobile games, fair from the first tap";
export const ABOUT =
  "Daymark Tower is an independent mobile game studio. We design, draw and build cozy puzzle and hidden-object games for phones and tablets: easy to pick up, calm to play and free of tricks.";
export const SUPPORT_EMAIL = "hello@daymarktower.com";
/** Google Play developer page — null until the first game is published */
export const PLAY_DEV_URL: string | null = null;
export const FOUNDED = "2026";

/** mailto link that pre-fills a "tell me when it launches" request */
export const notifyHref = (name: string) =>
  `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`Tell me when ${name} launches`)}`;

/** Hidden until set: the inbox for publishers, artists and playtesters (same as support for now) */
export const WORK_EMAIL = SUPPORT_EMAIL;
export const playtestHref = (name: string) =>
  `mailto:${WORK_EMAIL}?subject=${encodeURIComponent(`I'd like to playtest ${name}`)}`;

export const HOME_FAQ: FaqEntry[] = [
  {
    q: "What is Daymark Tower?",
    a: "Daymark Tower is an independent mobile game studio, founded in 2026. We design, draw and build cozy puzzle and hidden-object games for Android phones and tablets, with iOS to follow. Our first game is Find Hidden Animals: Inkyzoo.",
  },
  {
    q: "What kind of games do you make?",
    a: "Casual games you can play in a few calm minutes: puzzle games, hidden-object (seek-and-find) games and other cozy games with clear rules, fair taps and no timers chasing you.",
  },
  {
    q: "When is Inkyzoo coming out?",
    a: "Inkyzoo is in development and will launch on Google Play for Android first, with iOS to follow. Email us or follow the devlog and we will tell you the day it is out, or ask to join the playtest.",
  },
  {
    q: "Are Daymark Tower games free to play?",
    a: "Yes. Inkyzoo will be free to download and play. The first version is built around in-game coins you earn by playing, with no ads, and we will never use fake close buttons or ads in the middle of a level.",
  },
  {
    q: "Which devices can I play on?",
    a: "Android phones and tablets first, through Google Play. iOS (iPhone and iPad) comes after the Android launch. Our games play offline once installed.",
  },
  {
    q: "Can I playtest your games or work with you?",
    a: `Yes. We are looking for playtesters, and we are happy to hear from publishers, artists and sound designers. Email ${SUPPORT_EMAIL}.`,
  },
  {
    q: "Why is the studio called Daymark Tower?",
    a: "A daymark is a striped tower on the coast that sailors steer by in daylight. It is easy to spot, it does not move and it never misleads. That is the kind of game studio we want to be.",
  },
];

/* What the studio makes — home "What we make" cards */
export const GENRES = [
  { image: "/art/genre-puzzle.jpg", title: "Puzzle games",        body: "Clear rules, clever levels and the good kind of stuck. Every puzzle has a fair way through." },
  { image: "/art/genre-hidden.jpg", title: "Hidden-object games", body: "Huge hand-drawn scenes full of things to find. Zoom, look closer and spot them all." },
  { image: "/art/genre-cozy.jpg",   title: "Cozy casual games",   body: "Short, relaxing sessions for the bus, the sofa or bedtime. No timers, no stress." },
  { image: "/art/genre-next.jpg",   title: "New games brewing",   body: "We are already prototyping what comes after Inkyzoo. Follow the devlog to see it first." },
];

/* How a game gets made here — home "How we build games" steps */
export const PIPELINE = [
  { icon: "bulb" as const,    title: "Idea",              body: "A simple verb that is fun on its own, like tap the hidden animal." },
  { icon: "gamepad" as const, title: "Prototype",         body: "A rough playable build in days, played until the core loop feels right." },
  { icon: "brush" as const,   title: "Art & sound",       body: "Our own characters, scenes and sounds, tuned for small screens." },
  { icon: "users" as const,   title: "Playtest",          body: "Real players on real phones. If a tap feels unfair, we fix it." },
  { icon: "rocket" as const,  title: "Launch & updates",  body: "Release on Google Play, then new levels and worlds as players ask." },
];

/* Player promises — shown on the home page and /about */
export const PRINCIPLES = [
  { n: "01", image: "/art/spot-fair.jpg",  title: "Fair by design",     body: "Taps that count and buttons that do what they say. No fake close buttons, no reward hidden where the free option was." },
  { n: "02", image: "/art/spot-calm.jpg",  title: "Calm, never rushed", body: "No timers chasing you. A wrong tap costs a soft heart that refills on its own, so you can always keep playing." },
  { n: "03", image: "/art/spot-hints.jpg", title: "Hints that help",    body: "Hints point you the right way and let you make the find yourself. We never auto-solve the fun away." },
  { n: "04", image: "/art/spot-made.jpg",  title: "Made by us",         body: "Every character, scene and sound in our games is our own work, drawn and tuned for small screens." },
];
