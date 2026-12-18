import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getArticle } from '../data.js';
import { useBack, useFadeImage, useTitle } from '../hooks.js';
import { useStore } from '../store.jsx';
import { BackIcon, BookmarkIcon, MoreIcon } from '../components/Icons.jsx';
import NotFound from './NotFound.jsx';

export default function Article() {
  const { id } = useParams();
  const a = getArticle(id);
  const { isSaved, toggleSave } = useStore();
  const back = useBack();
  const [toast, setToast] = useState('');
  const heroImg = useFadeImage();
  useTitle(a?.title);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  if (!a) return <NotFound />;

  const saved = isSaved(a.id);
  const who = a.author;

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: a.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setToast('Link copied');
      }
    } catch {
      /* share sheet dismissed or clipboard blocked */
    }
  }

  return (
    <div className="article-page">
      <div className="article-hero">
        <img {...heroImg} src={a.img} alt="" style={{ objectPosition: a.pos }} />
        <div className="hero-bar">
          <button type="button" className="glass" aria-label="Back" onClick={back}>
            <BackIcon />
          </button>
          <span className="spacer" />
          <button
            type="button"
            className="glass"
            aria-label="Bookmark"
            aria-pressed={saved}
            onClick={() => {
              toggleSave(a.id);
              setToast(saved ? 'Removed from bookmarks' : 'Saved to bookmarks');
            }}
          >
            <BookmarkIcon active={saved} strokeWidth={1.8} />
          </button>
          <button type="button" className="glass" aria-label="More options" onClick={share}>
            <MoreIcon />
          </button>
        </div>
      </div>

      <article className="article">
        <Link to={`/streamer/${who.id}`} className="author">
          <img src={who.av} alt="" />
          <span className="author__text">
            <span className="author__name">{who.user}</span>
            <span className="author__meta">
              <span>{a.ago}</span>
              <span className="dot">•</span>
              <span>{a.read}</span>
              <span className="dot">•</span>
              <span className="cat">{a.cat}</span>
            </span>
          </span>
        </Link>
        <h1>{a.title}</h1>
        <p className="article__lead">{a.lead}</p>
        <p className="article__bold">{a.bold}</p>
        {a.body.map((p, i) => (
          <p key={i} className="article__p">
            {p}
          </p>
        ))}
      </article>

      <div className={`toast${toast ? ' toast--show' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </div>
  );
}
