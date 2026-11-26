import Link from "next/link";

export default function NotFound() {
  return (
    <article className="article" style={{ textAlign: "center", padding: "120px 20px" }}>
      <h1 className="display h1">Missed <span className="accent">punch</span></h1>
      <p className="lede" style={{ margin: "20px auto" }}>That page isn&apos;t here.</p>
      <Link className="btn" href="/">Back to Ringwise</Link>
    </article>
  );
}
