import { legalHtml } from "@/lib/legal";
import { og } from "@/lib/site";

export const metadata = og("Privacy Policy | Ringwise", "Ringwise Privacy Policy: how the boxing training app handles your account, training data and camera.", "/privacy/");

export default function Page() {
  const { title, html } = legalHtml("privacy");
  return (
    <article className="article legal">
      <h1 className="display h2">{title}</h1>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </article>
  );
}
