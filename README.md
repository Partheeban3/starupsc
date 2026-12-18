# STAR — UPSC Knowledge Platform

A responsive UPSC learning website with a GitHub-backed article manager. It is hosted directly from this repository using **GitHub Pages**; no Netlify service or backend is required.

## Live website
https://partheeban3.github.io/starupsc/

## Article manager
Open https://partheeban3.github.io/starupsc/admin/

The dashboard connects directly to the GitHub Contents API. It supports creating, editing, deleting, drafting and publishing articles. Each save creates a commit to `content/articles.js` on `main`.

### One-time administrator setup
1. Sign in to GitHub as **@Partheeban3**.
2. Create a fine-grained personal access token restricted to **Partheeban3/starupsc**.
3. Grant Repository permissions → **Contents: Read and write**. Set an expiry.
4. Open the article manager, paste the token and connect.

The dashboard verifies that the token belongs to **@Partheeban3**. The token is held only in page memory for that session; it is not written to localStorage, cookies, GitHub files or the public website. Disconnect or close the tab to clear it. Never commit a token or paste it into a public issue.

## Publishing
The dashboard writes articles in the existing `window.STAR_ARTICLES` format. Draft articles are stored in GitHub but hidden from the public website. Published articles become public after GitHub Actions completes the Pages deployment.

## Project structure
- `index.html` — public application shell
- `404.html` — route fallback for GitHub Pages
- `admin/index.html` — GitHub-connected content dashboard
- `assets/css/style.css` — public-site styles
- `assets/js/app.js` — public-site rendering
- `content/articles.js` — article data
- `content/practice.js` — Prelims and Mains practice data
- `.github/workflows/pages.yml` — automatic GitHub Pages deployment
