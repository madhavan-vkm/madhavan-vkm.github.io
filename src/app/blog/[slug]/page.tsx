import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HeroArt } from "@/components/TelecomArt";
import { formatDate, getAllPosts, getPost } from "@/lib/blog";
import { site } from "@/data/profile";

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  const url = `${site.url}/blog/${post.slug}/`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: [site.name],
      section: post.category,
      tags: post.tags,
      images: [{ url: site.ogImage, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description, images: [site.ogImage] },
  };
}

export default function BlogPost({ params }: Params) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Person", name: site.name, url: site.url },
    image: `${site.url}${site.ogImage}`,
    mainEntityOfPage: `${site.url}/blog/${post.slug}/`,
    keywords: post.tags.join(", "),
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <header className="page-hero article-head">
        <HeroArt />
        <div className="container">
          <div className="article-wrap">
            <span className="eyebrow">{post.category}</span>
            <h1>{post.title}</h1>
            <p>{post.description}</p>
            <div className="meta">
              <span>By {site.name}</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>{post.readingTime} min read</span>
            </div>
          </div>
        </div>
      </header>
      <div className="section" style={{ paddingTop: 64 }}>
        <div className="container">
          <div className="article-wrap">
            <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
            <div className="author-box">
              <div>
                <strong>{site.displayName}</strong>
                <span>{site.title}</span>
              </div>
            </div>
            <Link href="/blog/" className="back-link">← All insights</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
