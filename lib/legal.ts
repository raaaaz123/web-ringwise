import { readFileSync } from "node:fs";
import { join } from "node:path";

/** The app ships its own privacy policy and terms (Ringwise/App/Resources/Legal); content/legal is a copy of them
 *  (`npm run legal` refreshes it from the app repo) so this repo builds on its own. A tiny Markdown subset: #, ##, paragraphs, "- " lists, **bold**, _italic_, links. */
export function legalHtml(name: "privacy" | "terms"): { title: string; html: string } {
  const md = readFileSync(join(process.cwd(), "content", "legal", `${name}.md`), "utf8");
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const inline = (s: string) =>
    esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|\W)_(.+?)_(?=\W|$)/g, "$1<em>$2</em>")
      .replace(/\[(.+?)\]\((https?:\/\/[^)\s]+|mailto:[^)\s]+)\)/g, '<a class="accent" href="$2">$1</a>')
      .replace(/(^|[\s(])((?:https?:\/\/)[^\s)<]+)/g, '$1<a class="accent" href="$2">$2</a>')
      .replace(/([a-z0-9._-]+@[a-z0-9.-]+\.[a-z]+)/gi, (m, e, off, all) => (all.slice(Math.max(0, off - 7), off) === "mailto:" ? m : `<a class="accent" href="mailto:${e}">${e}</a>`));
  let title = "";
  const out: string[] = [];
  let list = false;
  for (const raw of md.split("\n")) {
    const line = raw.trim();
    if (line.startsWith("- ")) {
      if (!list) { out.push("<ul>"); list = true; }
      out.push(`<li>${inline(line.slice(2))}</li>`);
      continue;
    }
    if (list) { out.push("</ul>"); list = false; }
    if (!line) continue;
    if (line.startsWith("## ")) out.push(`<h2>${inline(line.slice(3))}</h2>`);
    else if (line.startsWith("# ")) title = line.slice(2);
    else out.push(`<p>${inline(line)}</p>`);
  }
  if (list) out.push("</ul>");
  return { title, html: out.join("\n") };
}
