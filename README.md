# madhavan-vkm.github.io

Personal profile site of **Madhavan V — Senior Telecom Expert | Packet Core | IN Charging | OSS/BSS Service Assurance | Telecom Security**.

Plain static HTML/CSS/JS, so there is **no build step**. GitHub Pages serves the files exactly as they are.

## Publish to https://madhavan-vkm.github.io/

1. On GitHub (account `madhavan-vkm`), create a **public** repository named exactly `madhavan-vkm.github.io`.
   If it already exists with the older Next.js project, delete all of its files first, including `.github/workflows/`.
2. Upload **all files in this folder**, keeping the folders, to the `main` branch. On github.com you can use **Add file → Upload files** and drag in the extracted folder's contents. With git:
   ```bash
   git init
   git add .
   git commit -m "Profile site"
   git branch -M main
   git remote add origin https://github.com/madhavan-vkm/madhavan-vkm.github.io.git
   git push -u origin main
   ```
3. In the repository, go to **Settings → Pages → Build and deployment → Source: Deploy from a branch**, then choose **Branch: main / (root)** and click **Save**.
4. The site goes live at https://madhavan-vkm.github.io/ after about a minute.

## Structure

```
index.html                 Home page
blog/                      Insights index + one folder per article
assets/css/style.css       Design system (light/dark themes)
assets/js/main.js          Theme toggle, mobile menu, scroll reveal, blog filter
images/                    Portrait, LinkedIn preview image, telecom photos
favicon.svg                Telecom-tower logo
sitemap.xml, robots.txt    For search engines
.nojekyll                  Tells GitHub Pages to serve files as-is
```

## Editing

- **Text:** edit `index.html` directly. Every section is plain HTML.
- **Photo:** replace `images/madhavan-v.jpg`, keeping the same file name. Use a square image of at least 1024 px.
