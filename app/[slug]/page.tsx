import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq, FinalCta, JsonLd, Shot, StoreButtons } from "@/components/ui";
import { FEATURES } from "@/lib/content";
import { og } from "@/lib/site";
import { appLd, crumbsLd, faqLd } from "@/lib/schema";

export const dynamicParams = false;
export const generateStaticParams = () => FEATURES.map((f) => ({ slug: f.slug }));

const find = (slug: string) => FEATURES.find((f) => f.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const f = find((await params).slug);
  return f ? og(f.title, f.meta, `/${f.slug}/`) : {};
}

export default async function FeaturePage({ params }: { params: Promise<{ slug: string }> }) {
  const f = find((await params).slug);
  if (!f) notFound();
  const others = FEATURES.filter((o) => o.slug !== f.slug);
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Ringwise</Link> / {f.nav}</nav>
            <span className="kicker">{f.kicker}</span>
            <h1 className="display h1">{f.h1}</h1>
            <p className="lede" style={{ marginTop: 24 }}>{f.lede}</p>
            <div className="cta"><StoreButtons /></div>
          </div>
          <Shot src={f.shot} alt={f.shotAlt} priority />
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="grid">
            {f.points.map((p) => (
              <div className="card" key={p.h}><h3>{p.h}</h3><p>{p.p}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head"><span className="kicker">Get started</span><h2 className="display h2">How to use it</h2></div>
          <div className="grid">
            {f.steps.map((s, i) => (
              <div className="card" key={s}><div className="num">0{i + 1}</div><p style={{ color: "var(--text)" }}>{s}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head"><span className="kicker">FAQ</span><h2 className="display h2">Good to know</h2></div>
          <Faq items={f.faq} />
          <div className="grid" style={{ marginTop: 56 }}>
            {others.map((o) => (
              <Link className="card" key={o.slug} href={`/${o.slug}/`}>
                <span className="kicker" style={{ marginBottom: 6 }}>{o.kicker}</span>
                <h3>{o.h1}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
      <JsonLd data={appLd} />
      <JsonLd data={faqLd(f.faq)} />
      <JsonLd data={crumbsLd([{ name: "Ringwise", path: "/" }, { name: f.nav, path: `/${f.slug}/` }])} />
    </>
  );
}
