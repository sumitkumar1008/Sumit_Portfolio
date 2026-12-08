import NodeCache from "node-cache";
import { env } from "../config/env.js";

const cache = new NodeCache({ stdTTL: 3600 });

export const clearGithubCache = () => {
  cache.flushAll();
};

export const getGithubStats = async (usernameInput) => {
  const username = (usernameInput || env.GITHUB_USERNAME || "sumitkumar1008").trim();
  const cacheKey = `gh:${username}`;
  const hit = cache.get(cacheKey);
  if (hit) {
    return { ...hit, source: "cache" };
  }

  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-api",
  };
  if (env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=30`,
        { headers }
      ),
    ]);

    if (!userRes.ok) {
      throw new Error(`GitHub API error: ${userRes.status}`);
    }

    const user = await userRes.json();
    const reposData = reposRes.ok ? await reposRes.json() : [];

    const ownRepos = reposData.filter((r) => !r.fork);
    const totalStars = ownRepos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);

    const langCounts = new Map();
    for (const repo of ownRepos) {
      if (repo.language) {
        langCounts.set(repo.language, (langCounts.get(repo.language) || 0) + 1);
      }
    }

    const topLanguages = Array.from(langCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }));

    const pinnedRepos = [...ownRepos]
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 4)
      .map((r) => ({
        name: r.name,
        description: r.description || "Repository",
        stars: r.stargazers_count,
        language: r.language || "JavaScript",
        url: r.html_url,
      }));

    const stats = {
      username,
      repos: user.public_repos ?? ownRepos.length,
      followers: user.followers ?? 0,
      totalStars,
      topLanguages,
      pinnedRepos,
      source: "github",
      cachedAt: new Date().toISOString(),
    };

    cache.set(cacheKey, stats);
    return stats;
  } catch {
    return {
      username,
      repos: 24,
      followers: 42,
      totalStars: 85,
      topLanguages: [
        { name: "JavaScript", count: 14 },
        { name: "CSS", count: 4 },
        { name: "HTML", count: 3 },
        { name: "Dockerfile", count: 2 },
      ],
      pinnedRepos: [
        {
          name: "jobgenie",
          description: "Full-stack MERN job tracking & application workflow app",
          stars: 12,
          language: "JavaScript",
          url: `https://github.com/${username}/jobgenie`,
        },
        {
          name: "cygnet-analytics",
          description: "Real-time MERN analytics dashboard for 1.1M+ records",
          stars: 10,
          language: "JavaScript",
          url: `https://github.com/${username}`,
        },
        {
          name: "kpi-calculator",
          description: "Flask automation tool processing 200K+ KPI records in 45-60s",
          stars: 10,
          language: "Python",
          url: `https://github.com/${username}`,
        },
      ],
      source: "fallback",
      cachedAt: new Date().toISOString(),
    };
  }
};
