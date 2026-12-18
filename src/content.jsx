import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase.js';
import { setContent } from './data.js';
import { fallbackContent } from './fallbackContent.js';

const TIMEOUT_MS = 6000;

function fromRow(a) {
  return {
    id: a.id,
    sid: a.streamer_id,
    img: a.image_url,
    pos: a.image_position,
    cat: a.category,
    title: a.title,
    lead: a.lead,
    bold: a.highlight,
    body: a.body || [],
    readMinutes: a.read_minutes,
    isBreaking: a.is_breaking,
    publishedAt: a.published_at,
  };
}

function fromStreamer(s) {
  return { id: s.id, user: s.username, tag: s.tag, av: s.avatar_url, banner: s.banner_url, bio: s.bio };
}

async function loadFromSupabase() {
  const [streamers, articles] = await Promise.all([
    supabase.from('streamers').select('*').order('position').order('username'),
    supabase.from('articles').select('*').order('published_at', { ascending: false }),
  ]);
  if (streamers.error) throw streamers.error;
  if (articles.error) throw articles.error;
  return { streamers: streamers.data.map(fromStreamer), articles: articles.data.map(fromRow) };
}

/**
 * Loads streamers and articles from Supabase before rendering the app.
 * Falls back to the bundled content if Supabase is not configured, fails or is slow.
 */
export function ContentProvider({ children }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let done = false;
    const finish = (content, source) => {
      if (done) return;
      done = true;
      setContent(content);
      document.documentElement.dataset.contentSource = source;
      setReady(true);
    };

    if (!supabase) {
      finish(fallbackContent(), 'bundled');
      return undefined;
    }

    const timer = setTimeout(() => {
      console.warn('Supabase did not answer in time; showing bundled content.');
      finish(fallbackContent(), 'bundled');
    }, TIMEOUT_MS);

    loadFromSupabase()
      .then((content) => finish(content, 'supabase'))
      .catch((err) => {
        console.warn('Could not load content from Supabase; showing bundled content.', err);
        finish(fallbackContent(), 'bundled');
      })
      .finally(() => clearTimeout(timer));

    return () => clearTimeout(timer);
  }, []);

  return ready ? children : <div className="app-loading" aria-busy="true" />;
}
