import { FEATURES, GUIDES } from "./content";
import { APP_STORE_URL, DESCRIPTION, FACTS, FAQ, NAME, SITE_URL, STORE_NAME, SUPPORT_EMAIL, UPDATED } from "./site";

/** llms.txt (https://llmstxt.org): a plain summary with links, for AI assistants and answer engines. */
export function llmsTxt(full = false): string {
  const L: string[] = [];
  L.push(`# ${NAME}`, "", `> ${DESCRIPTION}`, "");
  L.push(`- App Store name: ${STORE_NAME}`, `- Platform: ${FACTS.platform}`, `- Download: ${APP_STORE_URL}`,
    `- Price: ${FACTS.pricing}`, `- Punches recognised: ${FACTS.punches.join(", ")} (with speed in ${FACTS.speedUnits})`,
    `- App languages: ${FACTS.uiLanguages}`, `- Contact: ${SUPPORT_EMAIL}`, `- Updated: ${UPDATED}`, "");
  L.push("## Features", "");
  for (const f of FEATURES) {
    L.push(`- [${f.nav}](${SITE_URL}/${f.slug}/): ${f.lede}`);
    if (full) { for (const p of f.points) L.push(`  - ${p.h}: ${p.p}`); }
  }
  L.push("", "## Learn boxing", "");
  for (const g of GUIDES) {
    L.push(`- [${g.name}](${SITE_URL}/learn/${g.slug}/): ${g.summary}`);
    if (full) {
      L.push(...g.steps.map((s, i) => `  ${i + 1}. ${s}`));
      L.push(`  - Common mistakes: ${g.mistakes.join("; ")}.`, `  - Drill: ${g.drill}`);
    }
  }
  L.push("", "## FAQ", "");
  for (const q of FAQ) L.push(`- **${q.q}** ${q.a}`);
  if (full) for (const f of FEATURES) for (const q of f.faq) L.push(`- **${q.q}** ${q.a}`);
  L.push("", "## Optional", "", `- [Privacy policy](${SITE_URL}/privacy/)`, `- [Terms of use](${SITE_URL}/terms/)`, `- [Support](${SITE_URL}/support/)`);
  if (!full) L.push(`- [Full text for LLMs](${SITE_URL}/llms-full.txt)`);
  return L.join("\n") + "\n";
}
