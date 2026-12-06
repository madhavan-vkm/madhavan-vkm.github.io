import Link from "next/link";
import type { PostMeta } from "@/lib/blog";
import { formatDate } from "@/lib/blog";

export default function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link href={`/blog/${post.slug}/`} className="post-card">
      <span className="cat">{post.category}</span>
      <h3>{post.title}</h3>
      <p>{post.description}</p>
      <div className="meta">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span>·</span>
        <span>{post.readingTime} min read</span>
      </div>
    </Link>
  );
}
