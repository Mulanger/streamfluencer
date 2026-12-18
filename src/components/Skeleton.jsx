import { useBack } from '../hooks.js';
import { Logo, SectionHead } from './Chrome.jsx';
import { BackIcon, BoltIcon } from './Icons.jsx';

/*
 * Loading skeletons. They reuse the real layout classes (.bcard, .nrow, .profile-banner …)
 * so every grey block has exactly the size of what replaces it and nothing jumps.
 * Headings that don't depend on data are shown for real.
 */

function Sk({ className = '', w, h, style }) {
  return <span className={`sk ${className}`} style={{ width: w, height: h, ...style }} aria-hidden="true" />;
}

function Busy({ className, children }) {
  return (
    <div className={className} aria-busy="true" aria-label="Loading">
      {children}
    </div>
  );
}

const repeat = (n, render) => Array.from({ length: n }, (_, i) => render(i));

// Slightly different line lengths so the skeleton looks like text, not a grid.
const widths = ['92%', '78%', '86%', '70%', '95%', '64%'];

function NewsRowSkeleton({ i = 0 }) {
  return (
    <div className="nrow">
      <Sk className="nrow__media" />
      <span className="nrow__body">
        <span className="meta">
          <Sk className="sk-circle" w={22} h={22} />
          <Sk className="sk-line sk-line--sm" w={130} />
        </span>
        <Sk className="sk-line sk-line--lg" w="100%" />
        <Sk className="sk-line sk-line--lg" w={widths[i % widths.length]} />
      </span>
    </div>
  );
}

function NewsListSkeleton({ rows = 6, boxed = true }) {
  const list = <div className="news-list">{repeat(rows, (i) => <NewsRowSkeleton key={i} i={i} />)}</div>;
  // Same box as the real feed (FeedBox) so the rows sit exactly where the real ones will.
  return boxed ? <div className="feed-box at-start">{list}</div> : list;
}

function HomeSkeleton() {
  return (
    <Busy className="home">
      <header className="home-logo">
        <Logo as="div" />
      </header>

      <div className="stories">
        {repeat(6, (i) => (
          <div key={i} className="story">
            <Sk className="sk-circle story__ring" />
            <Sk className="sk-line sk-line--sm" w={58} />
          </div>
        ))}
      </div>

      <section className="home-section home-section--breaking">
        <SectionHead title="Breaking News" to="/news" icon={<BoltIcon className="breaking-bolt" />} />
        <div className="breaking">
          {repeat(3, (i) => (
            <div key={i} className="bcard">
              <Sk className="bcard__media" />
              <Sk className="sk-line sk-line--xl" w="100%" />
              <Sk className="sk-line sk-line--xl" w={widths[i + 1]} />
              <span className="byline">
                <Sk className="sk-circle" w={30} h={30} />
                <Sk className="sk-line" w={90} />
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="home-section home-section--latest">
        <SectionHead title="Latest News" to="/news" className="section-head--latest" />
        <NewsListSkeleton rows={6} />
      </section>
    </Busy>
  );
}

function BackButton({ className }) {
  const back = useBack();
  return (
    <button type="button" className={`glass ${className || ''}`} aria-label="Back" onClick={back}>
      <BackIcon />
    </button>
  );
}

function ArticleSkeleton() {
  return (
    <Busy className="article-page">
      <div className="article-hero sk sk--dark">
        <div className="hero-bar">
          <BackButton />
        </div>
      </div>
      <div className="article">
        <span className="author">
          <Sk className="sk-circle author__avatar-sk" />
          <span className="author__text">
            <Sk className="sk-line sk-line--lg" w={120} />
            <Sk className="sk-line sk-line--sm" w={200} />
          </span>
        </span>
        <div className="article-sk__title">
          <Sk className="sk-line sk-line--title" w="100%" />
          <Sk className="sk-line sk-line--title" w="72%" />
        </div>
        {repeat(4, (i) => (
          <Sk key={i} className="sk-line sk-line--body" w={i === 3 ? '58%' : '100%'} />
        ))}
        <div className="article-sk__para">
          {repeat(5, (i) => (
            <Sk key={i} className="sk-line sk-line--body" w={i === 4 ? '40%' : widths[i]} />
          ))}
        </div>
      </div>
    </Busy>
  );
}

function ProfileSkeleton() {
  return (
    <Busy className="profile-page">
      <div className="profile-banner sk sk--dark">
        <BackButton />
      </div>
      <div className="profile-body">
        <Sk className="sk-circle profile-avatar profile-avatar--sk" />
        <div className="profile-head">
          <div className="profile-info">
            <Sk className="sk-line sk-line--title profile-name" w={190} />
            <Sk className="sk-line sk-line--body" w="100%" />
            <Sk className="sk-line sk-line--body" w="88%" />
            <Sk className="sk-line sk-line--body" w="40%" />
          </div>
          <div className="profile-actions">
            <Sk className="sk-pill" />
            <Sk className="sk-pill" />
          </div>
        </div>
        <section className="profile-news">
          <div className="section-head section-head--profile">
            <h2>Latest News</h2>
            <span className="view-all" aria-hidden="true">&nbsp;</span>
          </div>
          <div className="prows">
            {repeat(2, (i) => (
              <div key={i} className="prow">
                <Sk className="prow__media" />
                <span className="prow__body">
                  <Sk className="sk-line sk-line--sm" w={80} />
                  <Sk className="sk-line sk-line--lg" w="100%" />
                  <Sk className="sk-line sk-line--lg" w="75%" />
                  <Sk className="sk-line sk-line--sm" w={120} />
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Busy>
  );
}

const PAGE_TITLES = {
  '/news': 'All News',
  '/discover': 'Discover',
  '/bookmarks': 'Bookmarks',
  '/notifications': 'Notifications',
  '/audio': 'Audio',
};

function ListPageSkeleton({ title }) {
  return (
    <Busy className="page">
      <div className="page-head">
        {title ? <h1>{title}</h1> : <Sk className="sk-line sk-line--title" w={180} />}
        <Sk className="sk-line sk-line--sm page-head__sub-sk" w={220} />
      </div>
      <div className="page__section">
        <NewsListSkeleton rows={6} />
      </div>
    </Busy>
  );
}

export function PageSkeleton({ pathname }) {
  if (pathname === '/') return <HomeSkeleton />;
  if (pathname.startsWith('/article/')) return <ArticleSkeleton />;
  if (pathname.startsWith('/streamer/')) return <ProfileSkeleton />;
  return <ListPageSkeleton title={PAGE_TITLES[pathname]} />;
}
