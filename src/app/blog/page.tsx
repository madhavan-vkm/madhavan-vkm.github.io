import type { Metadata } from "next";
import Link from "next/link";
import BlogExplorer from "@/components/BlogExplorer";
import { FeatureArt, HeroArt } from "@/components/TelecomArt";
import { CATEGORIES, formatDate, getAllPosts, getFeaturedPost } from "@/lib/blog";
import { site } from "@/data/profile";

export const metadata: Metadata = {
  title: "Telecom Insights",
  description:
    "Telecom thought leadership by Madhavan V — 5G evolution, core network architecture, charging systems, service assurance, telecom security and AI-driven operations.",
  alternates: { canonical: "/blog/" },
  openGraph: {
    title: `Telecom Insights | ${site.name.toUpperCase()} — ${site.title}`,
    url: `${site.url}/blog/`,
    images: [{ url: site.ogImage, width: 1200, height: 630 }],
  },
};

export default function BlogIndex() {
  const posts = getAllPosts();
  const featured = getFeaturedPost(posts);
  const rest = posts.filter((p) => p.slug !== featured?.slug);

  return (
    <>
      <section className="page-hero">
        <HeroArt />
        <div className="container">
          <span className="eyebrow">Thought leadership</span>
          <h1>Telecom Insights</h1>
          <p>
            Practitioner perspectives on 5G core evolution, charging, service assurance, security and the move to
            automated, AI-assisted network operations.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {featured && (
            <Link href={`/blog/${featured.slug}/`} className="featured">
              <div className="featured-body">
                <span className="featured-label">Featured article</span>
                <h2>{featured.title}</h2>
                <p>{featured.description}</p>
                <div>
                  <span className="cat">{featured.category}</span>
                  <span style={{ color: "var(--ink-3)", fontSize: 14, marginLeft: 12 }}>
                    {formatDate(featured.date)} · {featured.readingTime} min read
                  </span>
                </div>
              </div>
              <div className="featured-art">
                <FeatureArt />
              </div>
            </Link>
          )}

          <div className="section-head" style={{ marginBottom: 24 }}>
            <span className="eyebrow">Browse by topic</span>
          </div>
          <BlogExplorer posts={rest.length ? rest : posts} categories={CATEGORIES} />
        </div>
      </section>
    </>
  );
}
