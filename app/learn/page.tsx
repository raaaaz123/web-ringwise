import Link from "next/link";
import { FinalCta, JsonLd } from "@/components/ui";
import { GUIDES } from "@/lib/content";
import { og } from "@/lib/site";
import { crumbsLd } from "@/lib/schema";

export const metadata = og(
  "Learn Boxing: Punches, Defense and Combos | Ringwise",
  "Free boxing technique guides: jab, cross, hook, uppercut, the slip and boxing combo numbers 1 to 6, with mistakes to avoid and drills.",
  "/learn/",
);

export default function Learn() {
  return (
    <>
      <section className="hero" style={{ paddingBottom: 0 }}>
        <div className="wrap" style={{ display: "block" }}>
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Ringwise</Link> / Learn</nav>
          <span className="kicker">Learn</span>
          <h1 className="display h1">Boxing basics, done right</h1>
          <p className="lede" style={{ marginTop: 24 }}>Every punch and the first defense, broken into steps, with the mistakes coaches see most and a drill to fix them.</p>
        </div>
      </section>
      <section>
        <div className="wrap tiles">
          {GUIDES.map((g) => (
            <Link className="tile" key={g.slug} href={`/learn/${g.slug}/`}>
              <img src={g.img} alt={`${g.name} technique`} width={760} height={507} loading="lazy" />
              <div>
                <b>{g.number && <span className="tag">{g.number}</span>}{g.name}</b>
                <p>{g.summary.split(". ")[0]}.</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <FinalCta title="Practice it with a coach watching" />
      <JsonLd data={crumbsLd([{ name: "Ringwise", path: "/" }, { name: "Learn", path: "/learn/" }])} />
    </>
  );
}
