import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 640 }}>
        <span className="eyebrow">404</span>
        <h1 style={{ fontSize: 40, margin: "16px 0" }}>Page not found</h1>
        <p style={{ color: "var(--ink-2)" }}>The page you requested is not available. It may have moved.</p>
        <Link href="/" className="btn btn-solid" style={{ marginTop: 16 }}>Return home</Link>
      </div>
    </section>
  );
}
