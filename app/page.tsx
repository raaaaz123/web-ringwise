import Link from "next/link";
import { Faq, FinalCta, JsonLd, Shot, StoreButton } from "@/components/ui";
import { FEATURES, GUIDES } from "@/lib/content";
import { DESCRIPTION, FAQ, FACTS } from "@/lib/site";
import { appLd, faqLd } from "@/lib/schema";

const SHOTS = [
  { src: "/img/shots/live_real.jpg", cap: "Every punch named, live" },
  { src: "/img/shots/home.jpg", cap: "Pick a round, press start" },
  { src: "/img/shots/self_scores.jpg", cap: "Coach report with fixes" },
  { src: "/img/shots/self_0.jpg", cap: "Video review of your round" },
  { src: "/img/shots/scout_0.jpg", cap: "Scout an opponent" },
  { src: "/img/shots/stats_ui.jpg", cap: "Punch mix and speed" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <span className="kicker">AI boxing coach for iPhone</span>
            <h1 className="display h1">
              The coach that <span className="accent">sees every punch</span>
            </h1>
            <p className="lede" style={{ marginTop: 24 }}>
              Prop up your iPhone and shadow box. Ringwise names and counts every jab, cross, hook and uppercut, live, then tells you what to fix.
            </p>
            <div className="cta">
              <StoreButton />
              <Link className="btn ghost" href="#how">How it works</Link>
            </div>
            <p className="note">No trackers. No bag needed. Camera frames never leave your iPhone.</p>
          </div>
          <Shot src="/img/shots/live_real.jpg" alt="Ringwise counting a cross at 2.9 m/s during a live shadow boxing round" priority />
        </div>
      </section>

      <section id="how">
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">How it works</span>
            <h2 className="display h2">Three steps. Then box.</h2>
          </div>
          <div className="grid">
            {[
              ["Stand it up", "Lean your iPhone against a wall or use a tripod, 2 to 3 meters away."],
              ["Step back", "Get your whole body in view. Ringwise shows when it's tracking."],
              ["Box the round", "Follow the combo calls. Every punch is named, counted and timed."],
            ].map(([h, p], i) => (
              <div className="card" key={h}>
                <div className="num">0{i + 1}</div>
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {FEATURES.map((f, i) => (
        <section key={f.slug}>
          <div className={`wrap split${i % 2 ? " rev" : ""}`}>
            <div>
              <span className="kicker">{f.kicker}</span>
              <h2 className="display h2">{f.h1}</h2>
              <p className="lede" style={{ marginTop: 18 }}>{f.lede}</p>
              <ul className="ticks">
                {f.points.slice(0, 3).map((p) => (
                  <li key={p.h}><div><b>{p.h}</b><span>{p.p}</span></div></li>
                ))}
              </ul>
              <Link className="more" href={`/${f.slug}/`}>More about {f.nav.toLowerCase()} →</Link>
            </div>
            {/* the hero already shows the live round, so punch tracking shows the round summary here */}
            {f.shot.endsWith("live_real.jpg")
              ? <Shot src="/img/shots/stats_ui.jpg" alt="Ringwise round summary: 34 punches, punch mix, 2.9 m/s top speed and 68% guard up" />
              : <Shot src={f.shot} alt={f.shotAlt} />}
          </div>
        </section>
      ))}

      <section aria-label="App screenshots" style={{ paddingTop: 24 }}>
        <div className="wrap sec-head">
          <span className="kicker">Inside the app</span>
          <h2 className="display h2">Real screens, real rounds</h2>
        </div>
        <div className="shots">
          {SHOTS.map((s) => (
            <figure key={s.src}>
              <img src={s.src} alt={`Ringwise screenshot: ${s.cap}`} width={660} height={1434} loading="lazy" />
              <figcaption>{s.cap}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">Learn</span>
            <h2 className="display h2">Technique, one punch at a time</h2>
            <p>Short guides to every punch, the slip and boxing combo numbers. Then go practice them with Ringwise counting.</p>
          </div>
          <div className="tiles">
            {GUIDES.map((g) => (
              <Link className="tile" key={g.slug} href={`/learn/${g.slug}/`}>
                <img src={g.img} alt={`${g.name} technique`} width={760} height={507} loading="lazy" />
                <div>
                  <b>{g.number && <span className="tag">{g.number}</span>}{g.name}</b>
                  <p>{g.meta.split(". ")[0]}.</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap split">
          <div>
            <span className="kicker">Private by design</span>
            <h2 className="display h2">Your camera stays yours</h2>
            <ul className="ticks">
              <li><div><b>On-device tracking</b><span>Body tracking runs on your iPhone. Live camera frames never leave it.</span></div></li>
              <li><div><b>No ads, no tracking</b><span>Nothing sold, nothing followed around the web.</span></div></li>
              <li><div><b>Your call</b><span>The video coach sends a few still frames only when you ask for a report.</span></div></li>
            </ul>
          </div>
          <div className="photo"><img src="/img/photos/photo-stance.jpg" alt="Boxer in a guard stance under red light" width={900} height={600} loading="lazy" /></div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="kicker">FAQ</span>
            <h2 className="display h2">Questions, answered</h2>
            <p className="dim">{DESCRIPTION}</p>
          </div>
          <Faq items={FAQ} />
          <p className="dim" style={{ marginTop: 24, fontSize: 15 }}>{FACTS.pricing}</p>
        </div>
      </section>

      <FinalCta />
      <JsonLd data={appLd} />
      <JsonLd data={faqLd(FAQ)} />
    </>
  );
}
