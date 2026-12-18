# STAR — UPSC Knowledge Platform

A responsive, static website for UPSC Civil Services preparation.

## Features
- Current-affairs articles with syllabus tags, Prelims pointers and Mains questions
- Daily and monthly archives
- GS1–GS4 filtering
- Prelims MCQs with instant feedback and explanations
- Mains answer frameworks
- Search across article content
- Mobile-friendly layout

## Structure
- `index.html` — application shell
- `assets/css/style.css` — visual design
- `assets/js/app.js` — navigation and page rendering
- `content/articles.js` — article content
- `content/practice.js` — Prelims and Mains practice content

## Deploy on Netlify
Import this GitHub repository into Netlify. Set the build command to blank and the publish directory to `.` (the repository root). No build step or package installation is required.

## Updating content
Add or edit article objects in `content/articles.js` inside `window.STAR_ARTICLES`. Each article includes an id, date, title, dek, GS papers, subject, tags, source, reading time, Prelims pointers, Mains questions and HTML body.

Add MCQs and Mains frameworks in `content/practice.js`. MCQ `answer` values are zero-based option indexes.

This is a static starter platform. Changes committed to GitHub are picked up by the next Netlify deploy.