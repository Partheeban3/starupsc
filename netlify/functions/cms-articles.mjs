import { getUser } from "@netlify/identity";

const OWNER = process.env.GITHUB_OWNER || "Partheeban3";
const REPO = process.env.GITHUB_REPO || "starupsc";
const BRANCH = process.env.GITHUB_BRANCH || "main";
const FILE_PATH = "content/articles.js";

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });
}

async function requireAdmin() {
  const user = await getUser();
  if (!user) return { error: json({ error: "Please sign in to the STAR admin account." }, 401) };
  const allowed = (process.env.CMS_ADMIN_EMAIL || "prthbnntsh8@gmail.com").trim().toLowerCase();
  if (!allowed) return { error: json({ error: "CMS_ADMIN_EMAIL is not configured in Netlify." }, 503) };
  if ((user.email || "").toLowerCase() !== allowed) {
    return { error: json({ error: "This account is not authorised to manage STAR articles." }, 403) };
  }
  if (!process.env.GITHUB_TOKEN) return { error: json({ error: "GITHUB_TOKEN is not configured in Netlify." }, 503) };
  return { user };
}

async function github(path, options = {}) {
  const response = await fetch("https://api.github.com/repos/" + OWNER + "/" + REPO + "/contents/" + path, {
    ...options,
    headers: {
      "Accept": "application/vnd.github+json",
      "Authorization": "Bearer " + process.env.GITHUB_TOKEN,
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "GitHub API request failed.");
  return data;
}

function readArticles(source) {
  const sandbox = {};
  const load = new Function("window", source + "\n; return window.STAR_ARTICLES || [];"); // Only evaluates the trusted article data file in this repository.
  const articles = load(sandbox);
  if (!Array.isArray(articles)) throw new Error("The article file does not contain a valid article list.");
  return articles;
}

function validateArticles(articles) {
  if (!Array.isArray(articles) || articles.length > 1000) throw new Error("Invalid article list.");
  const ids = new Set();
  for (const article of articles) {
    if (!article || typeof article !== "object") throw new Error("Each article must be an object.");
    for (const field of ["id", "date", "title", "dek", "subject", "body"]) {
      if (typeof article[field] !== "string" || !article[field].trim()) throw new Error("Every article needs a " + field + ".");
    }
    if (ids.has(article.id)) throw new Error("Article IDs must be unique.");
    ids.add(article.id);
    if (!Array.isArray(article.papers) || !Array.isArray(article.tags) ||
        !Array.isArray(article.prelims) || !Array.isArray(article.mains)) {
      throw new Error("Papers, tags, Prelims pointers and Mains questions must be lists.");
    }
    if (!["published", "draft"].includes(article.status || "published")) throw new Error("Article status must be published or draft.");
  }
}

export default async (request) => {
  if (!["GET", "POST"].includes(request.method)) return json({ error: "Method not allowed." }, 405);
  try {
    const auth = await requireAdmin();
    if (auth.error) return auth.error;
    if (request.method === "GET") {
      const file = await github(FILE_PATH);
      const source = Buffer.from(file.content.replace(/\n/g, ""), "base64").toString("utf8");
      return json({ articles: readArticles(source) });
    }
    const payload = await request.json();
    validateArticles(payload.articles);
    const current = await github(FILE_PATH);
    const source = "window.STAR_ARTICLES = " + JSON.stringify(payload.articles, null, 2) + ";\n";
    const saved = await github(FILE_PATH, {
      method: "PUT",
      body: JSON.stringify({
        message: "Manage STAR UPSC articles from admin dashboard",
        content: Buffer.from(source, "utf8").toString("base64"),
        sha: current.sha,
        branch: BRANCH
      })
    });
    return json({ ok: true, commit: saved.commit?.sha || null, count: payload.articles.length });
  } catch (error) {
    return json({ error: error.message || "The article operation failed." }, 500);
  }
};
