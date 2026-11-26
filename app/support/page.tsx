import { Faq } from "@/components/ui";
import { FAQ, SUPPORT_EMAIL, og } from "@/lib/site";

export const metadata = og("Support | Ringwise", "Get help with Ringwise: setup, punch tracking, subscriptions and your account.", "/support/");

export default function Support() {
  return (
    <article className="article">
      <span className="kicker">Support</span>
      <h1 className="display h2">How can we help?</h1>
      <p className="lede" style={{ marginTop: 18 }}>
        Email <a className="accent" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> and we will get back to you.
        To manage or cancel a subscription, open Settings › your name › Subscriptions on your iPhone.
        You can delete your account in the app under Settings.
      </p>
      <h2>Common questions</h2>
      <Faq items={FAQ} />
    </article>
  );
}
