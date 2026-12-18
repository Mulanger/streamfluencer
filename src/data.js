import { timeAgo } from './lib/time.js';

// Content loaded once at startup by <ContentProvider> (content.jsx).
// Pages render only after setContent() has run, so these helpers can stay synchronous.
let db = { streamers: [], streamerById: {}, articles: [] };

export function setContent({ streamers, articles }) {
  const streamerById = Object.fromEntries(streamers.map((s) => [s.id, s]));
  db = {
    streamers,
    streamerById,
    articles: articles
      .filter((a) => streamerById[a.sid])
      .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)),
  };
}

function present(a) {
  return {
    ...a,
    author: db.streamerById[a.sid],
    ago: timeAgo(a.publishedAt),
    read: `${a.readMinutes} min read`,
  };
}

export function getArticle(id) {
  const a = db.articles.find((x) => x.id === id);
  return a ? present(a) : null;
}

export function getStreamer(id) {
  return db.streamerById[id] || null;
}

/** Newest first. */
export const allArticles = () => db.articles.map(present);
export const articlesBy = (sid) => allArticles().filter((a) => a.sid === sid);
export const breakingArticles = () => allArticles().filter((a) => a.isBreaking);
export const latestArticles = () => allArticles().filter((a) => !a.isBreaking);
export const storyStreamers = () => db.streamers;
export const categories = () => [...new Set(db.articles.map((a) => a.cat))];
