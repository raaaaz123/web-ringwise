// Everything the site says about the app lives here, so the pages, the structured data
// and llms.txt never disagree. Facts come from the live App Store listing (aso/listing/listing.json).

/** Canonical origin. ringwise.com/.app are owned by someone else: set NEXT_PUBLIC_SITE_URL to the domain you buy. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ringwiseai.com").replace(/\/$/, "");

export const APP_STORE_ID = "6838697548";
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;

/** Ringwise API (the website only calls the public waitlist form). */
export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "https://ringwise-api.161.97.84.24.sslip.io").replace(/\/$/, "");
export const ANDROID_PATH = "/android/";

export const NAME = "Ringwise";
export const STORE_NAME = "Boxing Training: Ringwise";
export const TAGLINE = "The boxing coach that sees every punch";
export const UPDATED = "2026-11-26";
export const SUPPORT_EMAIL = "rexatechin@gmail.com";

/** One paragraph that answers "what is Ringwise?" on its own: AI answer engines quote this. */
export const DESCRIPTION =
  "Ringwise is a boxing training app for iPhone. You stand your iPhone up, step back and box: Ringwise tracks your body " +
  "with the camera and counts every jab, cross, hook and uppercut live, with punch speed. It has a hands-free round timer " +
  "with voice combo calls, an AI video coach that reviews your rounds and scouts opponents, and a Fight mode with focus " +
  "mitts, online 1v1 bouts and leaderboards. Body tracking runs on the iPhone, so live camera frames never leave the device.";

export const META_DESCRIPTION =
  "Shadow box in front of your iPhone and Ringwise counts every jab, cross, hook and uppercut. Round timer, combo calls and an AI video coach.";

export const FACTS = {
  platform: "iPhone (iOS 18 or later)",
  punches: ["Jab", "Cross", "Hook", "Uppercut"],
  speedUnits: "m/s, km/h or mph",
  fightOpponents: 8,
  uiLanguages: 20,
  pricing: "Free to download. Ringwise Pro is a subscription (weekly, monthly or yearly); the yearly plan starts with a free trial.",
};

export const NAV = [
  { href: "/shadow-boxing-app/", label: "Punch tracking" },
  { href: "/boxing-timer/", label: "Round timer" },
  { href: "/ai-boxing-coach/", label: "AI coach" },
  { href: "/fight-mode/", label: "Fight mode" },
  { href: "/learn/", label: "Learn" },
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: "How does Ringwise count punches?",
    a: "Stand your iPhone up about two to three meters away so your whole body is in view. Ringwise tracks your body with the camera and recognises each jab, cross, hook and uppercut as you throw it, with its speed. No sensors or gloves with trackers are needed.",
  },
  {
    q: "Does my video leave my iPhone?",
    a: "No. Body tracking runs on your iPhone and live camera frames never leave it. The AI video coach sends a few still frames only when you ask for a report, and you can switch that off.",
  },
  {
    q: "Do I need a heavy bag?",
    a: "No. Ringwise is built for shadow boxing, so you only need a little floor space. It also works for heavy bag rounds, kickboxing and muay thai drills.",
  },
  {
    q: "Can I use it with music?",
    a: "Yes. The round timer and combo calls are spoken over your music, so you can train without touching your phone.",
  },
  {
    q: "Is Ringwise good for beginners?",
    a: "Yes. Setup asks your level, stance and goal, the combo calls start simple, and the Learn section shows each punch and defence step by step.",
  },
  {
    q: "How much does Ringwise cost?",
    a: FACTS.pricing + " You can cancel any time in your App Store settings.",
  },
  {
    q: "Which devices does it run on?",
    a: "iPhone. Punch tracking needs the camera, so the iPhone stands in front of you while you box.",
  },
];

export const og = (title: string, description: string, path: string, image = "/og.jpg") => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: SITE_URL + path, siteName: NAME, type: "website" as const, images: [{ url: image, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" as const, title, description, images: [image] },
});
