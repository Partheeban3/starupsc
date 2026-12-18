# STAR — UPSC Knowledge Platform

A responsive UPSC learning website with a private article-management dashboard.

## Public website
- Current-affairs articles with syllabus tags, Prelims pointers and Mains questions
- Daily and monthly archives; GS1–GS4 filtering
- Prelims MCQs and Mains answer frameworks
- Search and responsive layout

## Article manager
Open **/admin/** on the deployed website. The dashboard supports creating, editing, deleting, drafting and publishing articles. Changes are committed to `content/articles.js` in GitHub; Netlify then deploys the updated site.

## One-time Netlify setup required
The CMS uses Netlify Identity for administrator sign-in and a GitHub token stored only in Netlify Functions.

1. In Netlify, open **Project configuration → Identity** for the `starupsc` project and enable Identity.
2. Set registration to **Invite only**. Invite the administrator email address that will be used in `CMS_ADMIN_EMAIL`.
3. In Netlify project environment variables, add:
   - `CMS_ADMIN_EMAIL` — the invited administrator's email address.
   - `GITHUB_TOKEN` — a fine-grained GitHub personal access token for `Partheeban3/starupsc`, with **Contents: Read and write** permission.
   - `GITHUB_OWNER` — `Partheeban3` (optional; default is set).
   - `GITHUB_REPO` — `starupsc` (optional; default is set).
   - `GITHUB_BRANCH` — `main` (optional; default is set).
4. Trigger a new production deploy after setting the environment variables.

The GitHub token is never sent to the browser. The server-side function checks the signed-in user's email against `CMS_ADMIN_EMAIL` before reading or writing articles. Keep registration invite-only and do not share the administrator login.

## Article content
The dashboard writes articles in the existing `window.STAR_ARTICLES` data format. Draft articles are stored in GitHub but hidden from the public website. Published articles appear after Netlify finishes deploying.

## Local structure
- `index.html` — public application shell
- `admin/index.html` — private content dashboard
- `assets/css/style.css` — public-site styles
- `assets/js/app.js` — public-site rendering
- `content/articles.js` — article data
- `content/practice.js` — Prelims and Mains practice data
- `netlify/functions/cms-articles.mjs` — authenticated GitHub content API
