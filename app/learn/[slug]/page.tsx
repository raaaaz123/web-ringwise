import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FinalCta, JsonLd } from "@/components/ui";
import { GUIDES } from "@/lib/content";
import { NAME, SITE_URL, UPDATED, og } from "@/lib/site";
import { crumbsLd } from "@/lib/schema";

export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map((g) => ({ slug: g.slug }));
const find = (slug: string) => GUIDES.find((g) => g.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = find((await params).slug);
  return g ? og(g.title, g.meta, `/learn/${g.slug}/`, g.img) : {};
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = find((await params).slug);
  if (!g) notFound();
  const path = `/learn/${g.slug}/`;
  const isCombo = g.slug === "boxing-combos";
  const next = GUIDES[(GUIDES.indexOf(g) + 1) % GUIDES.length];
  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: isCombo ? "Boxing combos from beginner to advanced" : `How to throw a ${g.name.toLowerCase()}`,
    description: g.summary,
    image: SITE_URL + g.img,
    step: g.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, text: s })),
  };
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title.replace(" | Ringwise", ""),
    description: g.meta,
    image: SITE_URL + g.img,
    dateModified: UPDATED,
    author: { "@type": "Organization", name: NAME, url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#org` },
    mainEntityOfPage: SITE_URL + path,
  };
  return (
    <>
      <article className="article">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Ringwise</Link> / <Link href="/learn/">Learn</Link> / {g.name}</nav>
        {g.number && <span className="kicker">Punch {g.number}</span>}
        <h1 className="display h2">{isCombo ? "Boxing combo numbers" : `How to throw a ${g.name.toLowerCase()}`}</h1>
        <p className="answer">{g.summary}</p>
        <img className="hero-img" src={g.img} alt={`${g.name} technique illustration`} width={760} height={507} />

        <h2>{isCombo ? "The combo ladder" : "Step by step"}</h2>
        {isCombo && (
          <ul>
            <li><b>1</b> jab · <b>2</b> cross · <b>3</b> lead hook · <b>4</b> rear hook · <b>5</b> lead uppercut · <b>6</b> rear uppercut</li>
          </ul>
        )}
        <ol>{g.steps.map((s) => <li key={s}>{s}</li>)}</ol>

        <h2>Common mistakes</h2>
        <ul>{g.mistakes.map((m) => <li key={m}>{m}</li>)}</ul>

        <h2>Drill</h2>
        <p>{g.drill}</p>

        <h2>Practice with Ringwise</h2>
        <p>
          Ringwise counts and names your punches live through your iPhone camera, calls combos by number, and its{" "}
          <Link className="accent" href="/ai-boxing-coach/">AI video coach</Link> points out habits like a dropping guard. See{" "}
          <Link className="accent" href="/shadow-boxing-app/">punch tracking</Link>.
        </p>
        <p className="dim" style={{ fontSize: 15 }}>Next guide: <Link className="accent" href={`/learn/${next.slug}/`}>{next.name}</Link></p>
      </article>
      <FinalCta title="Throw it. Ringwise counts it." />
      <JsonLd data={howTo} />
      <JsonLd data={article} />
      <JsonLd data={crumbsLd([{ name: "Ringwise", path: "/" }, { name: "Learn", path: "/learn/" }, { name: g.name, path }])} />
    </>
  );
}
