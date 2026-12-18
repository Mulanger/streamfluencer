import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { allArticles, articlesBy, categories, getArticle, getStreamer, storyStreamers } from '../data.js';
import { useDragScroll, useTitle } from '../hooks.js';
import { useStore } from '../store.jsx';
import { FollowPill, NewsList } from '../components/Cards.jsx';
import { EmptyState, PageHead } from '../components/Chrome.jsx';
import { AudioIcon, BellIcon, BookmarkIcon } from '../components/Icons.jsx';

export function News() {
  const [params] = useSearchParams();
  const streamer = getStreamer(params.get('streamer'));
  const title = streamer ? `News about ${streamer.user}` : 'All News';
  useTitle(title);
  return (
    <div className="page">
      <PageHead title={title} sub={streamer ? 'Newest first.' : 'Every story, newest first.'} />
      {streamer && (
        <div className="page__filter">
          <Link to="/news" className="chip" aria-label={`Show all news, not only ${streamer.user}`}>
            {streamer.user} <span aria-hidden="true">×</span>
          </Link>
        </div>
      )}
      <div className="page__section">
        <NewsList items={streamer ? articlesBy(streamer.id) : allArticles()} boxed resetKey={streamer?.id} label={title} />
      </div>
    </div>
  );
}

export function Discover() {
  useTitle('Discover');
  const [cat, setCat] = useState('All');
  const items = allArticles().filter((a) => cat === 'All' || a.cat === cat);
  const cardsRef = useDragScroll();
  const chipsRef = useDragScroll();

  return (
    <div className="page">
      <PageHead title="Discover" sub="Find streamers and browse stories by topic." />

      <section className="page__section">
        <div className="section-head section-head--page">
          <h2>Streamers</h2>
        </div>
        <div className="scards" ref={cardsRef}>
          {storyStreamers().map((s) => (
            <div key={s.id} className="scard">
              <Link to={`/streamer/${s.id}`} className="scard__link">
                <span className="scard__banner">
                  <img src={s.banner} alt="" loading="lazy" />
                </span>
                <img className="scard__av" src={s.av} alt="" />
                <span className="scard__name">{s.user}</span>
                <span className="scard__tag">{s.tag}</span>
              </Link>
              <FollowPill sid={s.id} name={s.user} />
            </div>
          ))}
        </div>
      </section>

      <section className="page__section">
        <div className="section-head section-head--page">
          <h2>Browse by topic</h2>
        </div>
        <div className="chips" role="group" aria-label="Filter by topic" ref={chipsRef}>
          {['All', ...categories()].map((c) => (
            <button
              key={c}
              type="button"
              className="chip"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <NewsList items={items} boxed resetKey={cat} label={`${cat} stories`} />
      </section>
    </div>
  );
}

export function Bookmarks() {
  useTitle('Bookmarks');
  const { savedIds } = useStore();
  const items = savedIds.map(getArticle).filter(Boolean);
  return (
    <div className="page">
      <PageHead title="Bookmarks" sub={items.length ? `${items.length} saved ${items.length === 1 ? 'story' : 'stories'}` : null} />
      <div className="page__section">
        {items.length ? (
          <NewsList items={items} />
        ) : (
          <EmptyState
            Icon={BookmarkIcon}
            title="No saved stories yet"
            text="Tap the bookmark on any story and it will show up here."
            action={
              <Link to="/" className="pill pill--on pill--lg">
                Browse news
              </Link>
            }
          />
        )}
      </div>
    </div>
  );
}

export function Notifications() {
  useTitle('Notifications');
  const { isFollowing } = useStore();
  const items = allArticles().filter((a) => isFollowing(a.sid));
  return (
    <div className="page">
      <PageHead title="Notifications" sub="New stories from the streamers you follow." />
      <div className="page__section">
        {items.length ? (
          <ul className="notes">
            {items.map((a) => (
              <li key={a.id}>
                <Link to={`/article/${a.id}`} className="note">
                  <img src={a.author.av} alt="" />
                  <span className="note__body">
                    <span className="note__text">
                      New story about <strong>{a.author.user}</strong>
                    </span>
                    <span className="note__title">{a.title}</span>
                    <span className="note__ago">{a.ago}</span>
                  </span>
                  <img className="note__thumb" src={a.img} alt="" loading="lazy" style={{ objectPosition: a.pos }} />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            Icon={BellIcon}
            title="You're not following anyone"
            text="Follow a streamer to get their news here."
            action={
              <Link to="/discover" className="pill pill--on pill--lg">
                Find streamers
              </Link>
            }
          />
        )}
      </div>
    </div>
  );
}

export function Audio() {
  useTitle('Audio');
  return (
    <div className="page">
      <PageHead title="Audio" />
      <div className="page__section">
        <EmptyState
          Icon={AudioIcon}
          title="Audio is coming soon"
          text="Listen to stories and streamer podcasts on the go."
          action={
            <Link to="/" className="pill pill--on pill--lg">
              Back to news
            </Link>
          }
        />
      </div>
    </div>
  );
}
