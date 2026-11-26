import Link from "next/link";
import { ANDROID_PATH, APP_STORE_URL, NAME, NAV, SUPPORT_EMAIL } from "@/lib/site";
import { FEATURES, GUIDES } from "@/lib/content";

export function AppleLogo() {
  return (
    <svg viewBox="0 0 17 20" aria-hidden="true" fill="currentColor">
      <path d="M14.1 10.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9C3.6 4.8 2 5.8 1.1 7.4c-1.9 3.2-.5 8 1.3 10.6.9 1.3 1.9 2.7 3.3 2.6 1.3-.1 1.8-.8 3.4-.8s2 .8 3.4.8c1.4 0 2.3-1.3 3.2-2.6 1-1.5 1.4-2.9 1.4-3-.1 0-2.9-1.1-3-4.4ZM11.5 3c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.3 2-1.1 3.1 1.1.1 2.3-.6 3-1.5Z" />
    </svg>
  );
}

export function StoreButton({ ghost = false, label = "Download on the App Store" }: { ghost?: boolean; label?: string }) {
  return (
    <a className={ghost ? "btn ghost" : "btn"} href={APP_STORE_URL} rel="noopener">
      <AppleLogo />
      {label}
    </a>
  );
}

export function AndroidLogo() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M17.6 9.48 19.44 6.3a.5.5 0 0 0-.87-.5l-1.87 3.23A11.4 11.4 0 0 0 12 8.05c-1.69 0-3.28.36-4.7.98L5.43 5.8a.5.5 0 0 0-.87.5L6.4 9.48A10.8 10.8 0 0 0 1 18h22a10.8 10.8 0 0 0-5.4-8.52ZM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z" />
    </svg>
  );
}

/** Android isn't out yet: this button opens the waitlist. */
export function AndroidButton({ label = "Join Android waitlist" }: { label?: string }) {
  return (
    <Link className="btn ghost android" href={ANDROID_PATH}>
      <AndroidLogo />
      {label}
    </Link>
  );
}

/** The App Store button with the Android waitlist next to it. */
export function StoreButtons() {
  return (
    <div className="store-buttons">
      <StoreButton />
      <AndroidButton />
    </div>
  );
}

export function Header() {
  return (
    <header className="top">
      <div className="wrap">
        <Link href="/" className="brand" aria-label={`${NAME} home`}>
          <img src="/img/icon-128.png" alt="" width={30} height={30} />
          {NAME}
        </Link>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}>{n.label}</Link>
          ))}
        </nav>
        <StoreButton label="Get the app" />
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div>
          <Link href="/" className="brand" style={{ color: "var(--text)" }}>
            <img src="/img/icon-128.png" alt="" width={30} height={30} />
            {NAME}
          </Link>
          <p style={{ marginTop: 14 }}>The boxing training app that sees every punch. For iPhone.</p>
        </div>
        <div>
          <h4>App</h4>
          <ul>
            {FEATURES.map((f) => (
              <li key={f.slug}><Link href={`/${f.slug}/`}>{f.nav}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Learn</h4>
          <ul>
            {GUIDES.map((g) => (
              <li key={g.slug}><Link href={`/learn/${g.slug}/`}>{g.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><Link href={ANDROID_PATH}>Android waitlist</Link></li>
            <li><Link href="/support/">Support</Link></li>
            <li><Link href="/privacy/">Privacy</Link></li>
            <li><Link href="/terms/">Terms</Link></li>
            <li><a href={`mailto:${SUPPORT_EMAIL}`}>Contact</a></li>
          </ul>
        </div>
        <div className="legal-line">© 2026 {NAME}. Train safely: warm up, stay within your limits and stop if you feel pain.</div>
      </div>
    </footer>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Shot({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  if (src.includes("/photos/")) {
    return (
      <div className="photo">
        <img src={src} alt={alt} width={900} height={600} loading={priority ? "eager" : "lazy"} />
      </div>
    );
  }
  return (
    <div className="phone">
      <img src={src} alt={alt} width={660} height={1434} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} />
    </div>
  );
}

export function FinalCta({ title = "Your next round starts here" }: { title?: string }) {
  return (
    <section className="final">
      <div className="wrap">
        <img className="icon" src="/img/icon-128.png" alt="Ringwise app icon" width={84} height={84} />
        <h2 className="display h2">{title}</h2>
        <p className="lede" style={{ margin: "16px auto 0" }}>Prop up your iPhone, step back and box.</p>
        <StoreButtons />
      </div>
    </section>
  );
}
