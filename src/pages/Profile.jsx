import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { articlesBy, getStreamer } from '../data.js';
import { DESKTOP_QUERY, useBack, useFadeImage, useMediaQuery, useTitle } from '../hooks.js';
import { useStore } from '../store.jsx';
import { BackIcon, MessageIcon } from '../components/Icons.jsx';
import { FeedBox, ProfileRow } from '../components/Cards.jsx';
import NotFound from './NotFound.jsx';

// The designs cut the bio at 118 characters on mobile and 150 on desktop.
function shortBio(bio, max) {
  const cut = bio.lastIndexOf(' ', max);
  return bio.slice(0, cut > 0 ? cut : max).replace(/[,.]$/, '');
}

export default function Profile() {
  const { id } = useParams();
  const p = getStreamer(id);
  const { isFollowing, toggleFollow } = useStore();
  const back = useBack();
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const [bioOpen, setBioOpen] = useState(false);
  const bannerImg = useFadeImage();
  useTitle(p?.user);

  if (!p) return <NotFound />;

  const following = isFollowing(p.id);
  const items = articlesBy(p.id);

  return (
    <div className="profile-page">
      <div className="profile-banner">
        <img {...bannerImg} src={p.banner} alt="" />
        <button type="button" className="glass" aria-label="Back" onClick={back}>
          <BackIcon />
        </button>
      </div>

      <div className="profile-body">
        <img className="profile-avatar" src={p.av} alt={p.user} />

        <div className="profile-head">
          <div className="profile-info">
            <h1 className="profile-name">{p.user}</h1>
            <p className="profile-bio">
              {bioOpen ? (
                p.bio
              ) : (
                <>
                  {shortBio(p.bio, isDesktop ? 150 : 118)}…{' '}
                  <button type="button" className="read-more" onClick={() => setBioOpen(true)}>
                    Read More
                  </button>
                </>
              )}
            </p>
          </div>

          <div className="profile-actions">
            <button type="button" className="follow-btn" aria-pressed={following} onClick={() => toggleFollow(p.id)}>
              {following ? 'Following' : 'Follow'}
            </button>
            <button type="button" className="msg-btn">
              <MessageIcon />
              <span>Message</span>
            </button>
          </div>
        </div>

        <section className="profile-news">
          <div className="section-head section-head--profile">
            <h2>Latest News</h2>
            <Link to={`/news?streamer=${p.id}`} className="view-all">
              View all
            </Link>
          </div>
          <FeedBox label={`Latest News about ${p.user}`}>
            <div className="prows">
              {items.map((a) => (
                <ProfileRow key={a.id} a={a} />
              ))}
            </div>
          </FeedBox>
        </section>
      </div>
    </div>
  );
}
