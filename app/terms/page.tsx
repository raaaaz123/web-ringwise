import { legalHtml } from "@/lib/legal";
import { og } from "@/lib/site";

export const metadata = og("Terms of Use | Ringwise", "Ringwise Terms of Use: how the boxing training app handles your account, training data and camera.", "/terms/");

export default function Page() {
  const { title, html } = legalHtml("terms");
  return (
    <article className="article legal">
      <h1 className="display h2">{title}</h1>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}
