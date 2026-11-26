import { APP_STORE_URL, DESCRIPTION, NAME, SITE_URL, STORE_NAME, SUPPORT_EMAIL } from "./site";

export const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#org`,
  name: NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  email: SUPPORT_EMAIL,
  sameAs: [APP_STORE_URL],
};

export const appLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  "@id": `${SITE_URL}/#app`,
  name: STORE_NAME,
  alternateName: NAME,
  description: DESCRIPTION,
  operatingSystem: "iOS 18 or later",
  applicationCategory: "HealthApplication",
  applicationSubCategory: "Boxing training",
  url: SITE_URL,
  installUrl: APP_STORE_URL,
  downloadUrl: APP_STORE_URL,
  image: `${SITE_URL}/og.jpg`,
  screenshot: ["live_real", "home", "self_scores", "scout_0"].map((s) => `${SITE_URL}/img/shots/${s}.jpg`),
  publisher: { "@id": `${SITE_URL}/#org` },
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD", description: "Free download with an optional Ringwise Pro subscription" },
};

export const faqLd = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const crumbsLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: SITE_URL + c.path })),
});
