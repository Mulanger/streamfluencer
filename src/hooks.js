import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/** Same breakpoint as styles.css: below this the mobile design is used. */
export const DESKTOP_QUERY = '(min-width: 768px)';

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [query]);
  return matches;
}

export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} – Streamfluencer` : 'Streamfluencer – News about the streamers you follow';
  }, [title]);
}

/** Back button that goes home when the page was opened directly (no history to go back to). */
export function useBack() {
  const navigate = useNavigate();
  const location = useLocation();
  return () => {
    if (location.key !== 'default') navigate(-1);
    else navigate('/');
  };
}
