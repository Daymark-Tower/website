/**
 * Single source of truth for every Daymark Tower game and app.
 *
 * Drives the home spotlight, the /apps index, each /apps/[slug] landing page,
 * their schema and their OG cards. Once a game is live, copy should match its
 * Google Play listing, including whether it contains ads.
 */
import type { AppEntry } from "../lib/types";

export const apps: AppEntry[] = [
  /* ──────────────────────────────────────────────────────────── Inkyzoo ── */
  {
    id: "inkyzoo",
    title: "Find Hidden Animals: Inkyzoo",
    shortName: "Inkyzoo",
    genre: "Hidden Object",
    accent: "amber",
    status: "coming-soon",
    packageName: "com.daymarktower.inkyzoo",
    iconUrl: "/inkyzoo-icon.png",
    operatingSystem: "Android",
    applicationCategory: "GameApplication",
    applicationSubCategory: "Puzzle",
    containsAds: false,
    postTags: ["inkyzoo", "hidden-object"],
    highlight: "Spot cute animals hidden in giant drawings",
    tagline: "Spot cute animals hiding in giant drawings! A cozy, relaxing seek-and-find puzzle.",
    description:
      "A cozy hidden-object game. Cute animals hide in huge black-and-white drawings; pinch, pan and tap to find them, and each one pops into colour.",
    seoTitle: "Inkyzoo: Find Hidden Animals — Cozy Seek & Find Game",
    seoDescription:
      "Inkyzoo is a cozy hidden-object game for Android from Daymark Tower. Find cats, dogs, owls and more hiding in giant line-art worlds. Coming soon to Google Play.",
    schemaDescription:
      "Find Hidden Animals: Inkyzoo is a cozy seek-and-find puzzle game for Android. Each level is a giant black-and-white drawing with one kind of animal hidden in it; pinch to zoom, drag to look around and tap an animal to find it, and it pops into full colour. Eight themed worlds, twelve animals, fair taps, recharging hints and no timers.",
    keywords: [
      "inkyzoo",
      "find hidden animals",
      "hidden object game android",
      "seek and find game",
      "find the cat game",
      "cozy puzzle game",
      "relaxing hidden object game",
      "offline hidden object game",
    ],
    intro: [
      "Inkyzoo is a cozy hidden-object game. Every level is one huge black-and-white drawing (a busy bazaar, a farm, a kitchen, a space station) with one kind of animal hiding in it. Level one asks you to find the cats, level two the dogs, then parrots, cows, rabbits and more.",
      "Pinch to zoom, drag to look around and tap when you spot one. The animal squashes, pops into full colour and flies up to your counter. Find them all to clear the level, earn stars and coins, and move along the map to the next world.",
      "It is built to be calm and fair: no timer, wrong taps cost soft hearts that refill on their own, and hints point you to an area instead of solving the level for you.",
    ],
    features: [
      {
        title: "One animal per level",
        body: "Each level asks for one kind of animal, so you always know what you are looking for.",
        bullets: ["12 animals: cat, dog, parrot, cow, rabbit, duck, owl, fox, panda, pig, penguin, frog", "Each animal has a dozen poses to hide in", "A NEW! badge the first time an animal appears"],
      },
      {
        title: "Giant line-art worlds",
        body: "Detailed hand-made scenes that reward a slow look. Every animal you see is one to find: the scenes themselves have no drawn animals.",
        bullets: ["8 worlds, from Sunny Bazaar to Space Station", "Boss levels at the end of each world"],
      },
      {
        title: "Found it? It pops into colour",
        body: "Tap an animal and it squashes, fills with colour and sparkles up to the counter, so every find feels like a small win.",
      },
      {
        title: "Fair taps",
        body: "Zooming and panning never count as a guess, and taps snap to an animal that is close enough. If you missed, it really was a miss.",
      },
      {
        title: "Hints that help",
        body: "A Lens shows you where to look and the camera glides there, without picking the animal for you.",
      },
      {
        title: "Calm by default",
        body: "No timer. A wrong tap costs one of three soft hearts, and they refill on their own when you stop guessing.",
      },
    ],
    faq: [
      {
        q: "When will Inkyzoo be released?",
        a: "Inkyzoo is in development. It will launch on Google Play for Android first and come to iOS later. Email hello@daymarktower.com to hear when it is out.",
      },
      {
        q: "Will Inkyzoo be free?",
        a: "Yes, Inkyzoo will be free to download. The first version uses coins you earn by playing and has no ads.",
      },
      {
        q: "Does Inkyzoo work offline?",
        a: "Yes. The first worlds are included in the app and play without a connection. Later worlds download once and are kept for offline play.",
      },
      {
        q: "What happens when I tap the wrong spot?",
        a: "You lose one of three soft hearts. Hearts refill on their own after a short pause without mistakes, so you are never locked out or pushed to watch an ad.",
      },
      {
        q: "Is Inkyzoo suitable for kids?",
        a: "Inkyzoo is a gentle game with cute animals and no violence, made to be enjoyed by all ages. Its final content rating will be set by Google Play's rating questionnaire before launch.",
      },
    ],
    screenshots: [
      { src: "/apps/inkyzoo/01.jpg", alt: "Inkyzoo home screen with a parade of cute animals and a Play button" },
      { src: "/apps/inkyzoo/02.jpg", alt: "Level intro popup asking the player to find 9 cows in Sunny Bazaar" },
      { src: "/apps/inkyzoo/03.jpg", alt: "Goal banner over a black-and-white bazaar drawing: find 9 cows" },
      { src: "/apps/inkyzoo/04.jpg", alt: "Found cows popping into colour inside the line-art bazaar" },
      { src: "/apps/inkyzoo/05.jpg", alt: "Level complete screen with two of three stars and a coin reward" },
      { src: "/apps/inkyzoo/06.jpg", alt: "Pause menu with Resume, Restart and Map buttons" },
    ],
    gameFacts: [
      ["Levels", "200 in 8 worlds"],
      ["Game mode", "Single player"],
      ["Orientation", "Portrait"],
      ["Engine", "Unity"],
    ],
    gallery: {
      title: "Eight worlds to search",
      items: [
        { src: "/worlds/bazaar.jpg",  alt: "Line-art drawing of a busy festival bazaar", label: "Sunny Bazaar" },
        { src: "/worlds/farm.jpg",    alt: "Line-art drawing of a farmyard",              label: "Happy Farm" },
        { src: "/worlds/kitchen.jpg", alt: "Line-art drawing of a busy kitchen",          label: "Busy Kitchen" },
        { src: "/worlds/toyshop.jpg", alt: "Line-art drawing of a toy shop",              label: "Toy Shop" },
        { src: "/worlds/park.jpg",    alt: "Line-art drawing of a city park",             label: "City Park" },
        { src: "/worlds/beach.jpg",   alt: "Line-art drawing of a beach",                 label: "Beach Day" },
        { src: "/worlds/winter.jpg",  alt: "Line-art drawing of a snowy village",         label: "Snowy Village" },
        { src: "/worlds/space.jpg",   alt: "Line-art drawing of a space station",         label: "Space Station" },
      ],
    },
  },
];

export type AppGroup = "games" | "apps";

export function appGroup(app: AppEntry): AppGroup {
  return app.applicationCategory === "GameApplication" ? "games" : "apps";
}

export const APP_GROUPS: { id: AppGroup; title: string; body: string; icon: "puzzle" | "sparkle"; chip: string }[] = [
  { id: "games", title: "Games", body: "Cozy, fair puzzle games for a few calm minutes, with or without a connection.", icon: "puzzle",  chip: "chip-amber" },
  { id: "apps",  title: "Apps",  body: "Small, focused tools built with the same care as our games.",                    icon: "sparkle", chip: "chip-blue" },
];

export function getAllApps(): AppEntry[] {
  return apps;
}

/** Apps that are on Google Play — the only ones that get SoftwareApplication schema */
export function getLiveApps(): AppEntry[] {
  return apps.filter((a) => a.status === "live");
}

export function getAppById(id: string): AppEntry | null {
  return apps.find((a) => a.id === id) ?? null;
}

/** The app a blog post is about, matched on its tags */
export function getAppForPostTags(tags: string[]): AppEntry | null {
  return apps.find((a) => a.postTags.some((t) => tags.includes(t))) ?? null;
}

export function getAllAppIds(): { slug: string }[] {
  return apps.map((a) => ({ slug: a.id }));
}

export default apps;
