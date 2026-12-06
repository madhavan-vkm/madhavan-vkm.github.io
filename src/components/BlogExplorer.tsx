"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { PostMeta } from "@/lib/blog";

function fmt(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogExplorer({ posts, categories }: { posts: PostMeta[]; categories: readonly string[] }) {
  const [active, setActive] = useState<string>("All");
  const visible = useMemo(
    () => (active === "All" ? posts : posts.filter((p) => p.category === active)),
    [active, posts]
  );

  return (
    <>
      <div className="filters" role="group" aria-label="Filter articles by topic">
        {["All", ...categories].map((c) => (
          <button key={c} type="button" aria-pressed={active === c} onClick={() => setActive(c)}>
            {c}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="empty">New articles on {active} are in preparation.</p>
      ) : (
        <div className="post-grid">
          {visible.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}/`} className="post-card">
              <span className="cat">{post.category}</span>
              <h3>{post.title}</h3>
              <p>{post.description}</p>
              <div className="meta">
                <time dateTime={post.date}>{fmt(post.date)}</time>
                <span>·</span>
                <span>{post.readingTime} min read</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
