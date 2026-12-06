# madhavan-vkm.github.io

Executive profile and telecom insights site for **MADHAVAN V — Senior Telecom Expert | Packet Core | IN Charging | OSS/BSS Service Assurance | Telecom Security**.

Built with Next.js 14 (App Router, static export), deployed to GitHub Pages by GitHub Actions.

## Structure

```
content/blog/            Markdown articles (one .md file = one article)
public/images/           Portrait (madhavan-v.jpg, blue studio background) and og-image.jpg (LinkedIn preview, 1200×630)
src/data/profile.ts      ALL profile content: title, bio, experience, projects, skills, certifications
src/app/                 Pages: home, /blog, /blog/[slug], sitemap.xml, robots.txt, 404
src/components/          Header, footer, portrait, telecom line-art background, blog components
.github/workflows/       Build + deploy to GitHub Pages
```

## Publish to https://madhavan-vkm.github.io/

1. Create a **public** GitHub repository named exactly `madhavan-vkm.github.io` under the `madhavan-vkm` account.
2. Push this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/madhavan-vkm/madhavan-vkm.github.io.git
   git push -u origin main
   ```
3. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The workflow builds and deploys on every push to `main` (≈2 minutes).

## Run locally

Requires Node.js 18.17+ (20 LTS recommended).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site written to ./out
```

## Write a new article

Add `content/blog/my-article.md`:

```markdown
---
title: "Article title"
description: "One-sentence summary used on cards, Google and LinkedIn."
date: 2026-12-15
category: "Service Assurance"   # one of the categories below
tags: ["5G", "OSS"]
featured: false                 # true = shown as Featured Article on /blog
draft: false                    # true = hidden from the site
---

Your article in Markdown — headings, lists, tables, quotes and code are supported.
```

Categories: Telecom Insights · 5G Evolution · Core Network Architecture · Charging Systems · Service Assurance · Telecom Security · AI in Telecom · Automation in Telecom Operations

Push to `main` and the article, the home-page teaser and `sitemap.xml` update automatically.

## Update profile content

Edit `src/data/profile.ts`. Replace the portrait (shown in the hero only) by overwriting `public/images/madhavan-v.jpg` (square, ≥ 1024 px). Regenerate `og-image.jpg` if the photo changes.

## Content sources

Profile content was merged from the 2026 Netherlands CV (primary), the 2026 Copilot resume and the 2026 "old" resume, with titles aligned to the LinkedIn profile `linkedin.com/in/madhavanvijayakumar`. Where sources disagreed, the latest CV was used.
