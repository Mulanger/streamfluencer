import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../store.jsx';
import { useFadeImage } from '../hooks.js';

export function Media({ src, pos, className = '', eager = false }) {
  const fade = useFadeImage();
  return (
    <span className={`media ${className}`}>
      <img
        {...fade}
        src={src}
        alt=""
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={pos ? { objectPosition: pos } : undefined}
      />
    </span>
  );
}

const href = (a) => `/article/${a.id}`;

/** Breaking News card: carousel item on mobile, grid tile on desktop. */
export function BreakingCard({ a }) {
  return (
    <Link to={href(a)} className="bcard">
      <Media src={a.img} pos={a.pos} className="bcard__media" eager />
      <span className="bcard__title title">{a.title}</span>
      <span className="byline">
        <img src={a.author.av} alt="" />
        <span className="byline__user">{a.author.user}</span>
        <span className="live-now">Right now</span>
      </span>
    </Link>
  );
}

/** Latest News row. */
export function NewsRow({ a }) {
  return (
    <Link to={href(a)} className="nrow">
      <Media src={a.img} pos={a.pos} className="nrow__media" />
      <span className="nrow__body">
        <span className="meta">
          <img src={a.author.av} alt="" />
          <span className="meta__user">{a.author.user}</span>
          <span className="dot">•</span>
          <span>{a.ago}</span>
        </span>
        <span className="nrow__title title">{a.title}</span>
      </span>
    </Link>
  );
}

/**
 * On mobile a feed scrolls inside its own box (fixed max height), with a fade at the
 * edge that still has more content. On desktop it is a normal part of the page.
 * `resetKey` scrolls the box back to the top when it changes (e.g. a new filter).
 */
export function FeedBox({ children, resetKey, label }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const update = () => {
      const scrollable = el.scrollHeight > el.clientHeight + 1;
      el.classList.toggle('is-scrollable', scrollable);
      el.classList.toggle('at-start', el.scrollTop <= 1);
      el.classList.toggle('at-end', el.scrollTop + el.clientHeight >= el.scrollHeight - 1);
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    return () => {
      el.removeEventListener('scroll', update);
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    if (ref.current) ref.current.scrollTop = 0;
  }, [resetKey]);

  return (
    <div className="feed-box at-start" ref={ref} role="region" aria-label={label} tabIndex={-1}>
      {children}
    </div>
  );
}

export function NewsList({ items, boxed = false, resetKey, label }) {
  const list = (
    <div className="news-list">
      {items.map((a) => (
        <NewsRow key={a.id} a={a} />
      ))}
    </div>
  );
  return boxed ? (
    <FeedBox resetKey={resetKey} label={label}>
      {list}
    </FeedBox>
  ) : (
    list
  );
}

/** Row on the streamer profile ("Latest News" from that streamer). */
export function ProfileRow({ a }) {
  return (
    <Link to={href(a)} className="prow">
      <Media src={a.img} pos={a.pos} className="prow__media" />
      <span className="prow__body">
        <span className="prow__ago">{a.ago}</span>
        <span className="prow__title title">{a.title}</span>
        <span className="tags">
          <span className="cat">{a.cat}</span>
          <span className="dot">•</span>
          <span>{a.read}</span>
        </span>
      </span>
    </Link>
  );
}

export function FollowPill({ sid, name }) {
  const { isFollowing, toggleFollow } = useStore();
  const on = isFollowing(sid);
  return (
    <button
      type="button"
      className={`pill ${on ? 'pill--on' : 'pill--off'}`}
      aria-pressed={on}
      aria-label={`${on ? 'Unfollow' : 'Follow'} ${name}`}
      onClick={() => toggleFollow(sid)}
    >
      {on ? 'Following' : 'Follow'}
    </button>
  );
}

export function StoryRing({ s }) {
  return (
    <span className="story__ring">
      <span>
        <img src={s.av} alt="" />
      </span>
    </span>
  );
}
