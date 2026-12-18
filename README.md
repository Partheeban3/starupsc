# STAR — UPSC Knowledge Platform

A responsive UPSC learning website with a GitHub-backed article manager.

## Public website
- Current-affairs articles with syllabus tags, Prelims pointers and Mains questions
- Daily and monthly archives; GS1–GS4 filtering
- Prelims MCQs and Mains answer frameworks
- Search and responsive layout

## Article manager (GitHub only)
Open **/admin/** on the website. The dashboard connects directly to the GitHub Contents API. It supports creating, editing, deleting, drafting and publishing articles. Each save creates a commit to `content/articles.js` on `main`.

### One-time administrator setup
1. Sign in to GitHub as **@Partheeban3**.
2. Open GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens.
3. Create a token restricted to **Partheeban3/starupsc**.
4. Grant **Contents: Read and write** under Repository permissions. Set an expiry.
5. Open `/admin/`, paste the token and connect.

The dashboard verifies that the token belongs to **@Partheeban3**. The token is held only in page memory for that session; it is not written to localStorage, cookies, GitHub files or the public website. Disconnect or close the tab to clear it. Never commit a token or paste it into a public issue.

## Publishing
The dashboard writes articles in the existing `window.STAR_ARTICLES` format. Draft articles are stored in GitHub but hidden from the public website. Published articles appear after the connected static-site host completes its next deployment.

## Project structure
- `index.html` — public application shell
- `admin/index.html` — GitHub-connected content dashboard
- `assets/css/style.css` — public-site styles
- `assets/js/app.js` — public-site rendering
- `content/articles.js` — article data
- `content/practice.js` — Prelims and Mains practice data
