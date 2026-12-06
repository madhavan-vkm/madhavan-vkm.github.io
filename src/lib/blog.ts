import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export const CATEGORIES = [
  "Telecom Insights",
  "5G Evolution",
  "Core Network Architecture",
  "Charging Systems",
  "Service Assurance",
  "Telecom Security",
  "AI in Telecom",
  "Automation in Telecom Operations",
] as const;

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  featured: boolean;
  readingTime: number;
};

export type Post = PostMeta & { html: string };

function readFile(file: string) {
  const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const slug = file.replace(/\.md$/, "");
  const words = content.trim().split(/\s+/).length;
  const meta: PostMeta = {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    date: data.date ? new Date(data.date).toISOString().slice(0, 10) : "1970-01-01",
    category: String(data.category ?? "Telecom Insights"),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    featured: Boolean(data.featured),
    readingTime: Math.max(1, Math.round(words / 220)),
  };
  return { meta, content, draft: Boolean(data.draft) };
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md"))
    .map(readFile)
    .filter((p) => !p.draft)
    .map((p) => p.meta)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): Post | null {
  const file = `${slug}.md`;
  if (!fs.existsSync(path.join(BLOG_DIR, file))) return null;
  const { meta, content } = readFile(file);
  const html = marked.parse(content, { async: false, gfm: true }) as string;
  return { ...meta, html };
}

export function getFeaturedPost(posts = getAllPosts()): PostMeta | undefined {
  return posts.find((p) => p.featured) ?? posts[0];
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
