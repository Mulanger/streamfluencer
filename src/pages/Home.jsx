import { Link } from 'react-router-dom';
import { breakingArticles, latestArticles, storyStreamers } from '../data.js';
import { useDragScroll, useTitle } from '../hooks.js';
import { BreakingCard, NewsList, StoryRing } from '../components/Cards.jsx';
import { Logo, SectionHead } from '../components/Chrome.jsx';
import { BoltIcon } from '../components/Icons.jsx';

export default function Home() {
  useTitle();
  const breaking = breakingArticles();
  const latest = latestArticles();
  const storiesRef = useDragScroll();
  const breakingRef = useDragScroll();

  return (
    <div className="home">
      <header className="home-logo">
        <Logo as="h1" />
      </header>

      <nav aria-label="Streamers" className="stories" ref={storiesRef}>
        {storyStreamers().map((s) => (
          <Link key={s.id} to={`/streamer/${s.id}`} className="story">
            <StoryRing s={s} />
            <span className="story__name">{s.user}</span>
          </Link>
        ))}
      </nav>

      <section className="home-section home-section--breaking">
        <SectionHead title="Breaking News" to="/news" icon={<BoltIcon className="breaking-bolt" />} />
        <div className="breaking" ref={breakingRef}>
          {breaking.map((a) => (
            <BreakingCard key={a.id} a={a} />
          ))}
        </div>
      </section>

      <section className="home-section home-section--latest">
        <SectionHead title="Latest News" to="/news" className="section-head--latest" />
        <NewsList items={latest} boxed label="Latest News" />
      </section>
    </div>
  );
}
