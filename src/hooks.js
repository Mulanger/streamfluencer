import { useEffect, useRef, useState } from 'react';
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

/**
 * Mobile layout + mouse: click-and-drag scrolls the page vertically, with momentum,
 * the way a finger does on a phone. Touch devices are untouched (they scroll natively).
 * Horizontal drags are left to rows using useDragScroll. Text in an article stays selectable.
 */
export function useMouseDragPageScroll() {
  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 767px)');
    let id = null;
    let startX = 0;
    let startY = 0;
    let startTop = 0;
    let startPage = 0;
    let target = null; // a .feed-box that can scroll, or null for the page
    let lastY = 0;
    let lastT = 0;
    let velocity = 0;
    let dragging = false;
    let suppressClick = false;
    let raf = 0;

    const stopMomentum = () => cancelAnimationFrame(raf);

    const onDown = (e) => {
      stopMomentum();
      if (!mobile.matches || e.pointerType !== 'mouse' || e.button !== 0) return;
      if (e.target.closest('input, textarea, select, [contenteditable], .article__lead, .article__bold, .article__p')) return;
      id = e.pointerId;
      startX = e.clientX;
      startY = lastY = e.clientY;
      const box = e.target.closest('.feed-box');
      target = box && box.scrollHeight > box.clientHeight + 1 ? box : null;
      startTop = target ? target.scrollTop : window.scrollY;
      startPage = window.scrollY;
      lastT = performance.now();
      velocity = 0;
      dragging = false;
    };

    const onMove = (e) => {
      if (e.pointerId !== id) return;
      const dy = e.clientY - startY;
      if (!dragging) {
        const dx = e.clientX - startX;
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (Math.abs(dx) > Math.abs(dy)) {
          id = null; // horizontal: a row handles it (or nothing should happen)
          return;
        }
        dragging = true;
        document.documentElement.classList.add('is-page-dragging');
      }
      const now = performance.now();
      velocity = (e.clientY - lastY) / Math.max(1, now - lastT);
      lastY = e.clientY;
      lastT = now;
      if (target) {
        // Scroll the feed; whatever is left over past its top or bottom moves the page.
        const want = startTop - dy;
        const max = target.scrollHeight - target.clientHeight;
        const inBox = Math.max(0, Math.min(max, want));
        target.scrollTop = inBox;
        window.scrollTo(0, startPage + (want - inBox));
      } else {
        window.scrollTo(0, startTop - dy);
      }
      e.preventDefault();
    };

    const onUp = (e) => {
      if (e.pointerId !== id) return;
      id = null;
      if (!dragging) return;
      dragging = false;
      document.documentElement.classList.remove('is-page-dragging');
      suppressClick = true;
      setTimeout(() => (suppressClick = false), 0);

      // Momentum: keep gliding and slow down, like a flick on a phone.
      let v = -velocity * 16; // px per frame
      if (performance.now() - lastT > 80) v = 0; // finger was held still before release
      const scroller = target;
      const step = () => {
        if (Math.abs(v) < 0.5) return;
        if (scroller) {
          const before = scroller.scrollTop;
          scroller.scrollTop += v;
          const moved = scroller.scrollTop - before;
          if (Math.abs(moved) < Math.abs(v)) window.scrollBy(0, v - moved); // glide on into the page
        } else {
          window.scrollBy(0, v);
        }
        v *= 0.95;
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    const onClick = (e) => {
      if (suppressClick) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    const onDragStart = (e) => {
      if (mobile.matches) e.preventDefault();
    };

    document.addEventListener('pointerdown', onDown);
    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerup', onUp);
    document.addEventListener('pointercancel', onUp);
    document.addEventListener('click', onClick, true);
    document.addEventListener('dragstart', onDragStart);
    window.addEventListener('wheel', stopMomentum, { passive: true });
    window.addEventListener('touchstart', stopMomentum, { passive: true });
    return () => {
      stopMomentum();
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointercancel', onUp);
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('dragstart', onDragStart);
      window.removeEventListener('wheel', stopMomentum);
      window.removeEventListener('touchstart', stopMomentum);
    };
  }, []);
}

/**
 * Lets a horizontally scrolling row be dragged with the mouse.
 * Touch and trackpads already scroll natively; this adds the same for mouse users,
 * stops the browser from dragging the link/image instead, snaps to the nearest
 * card when the row uses scroll-snap, and swallows the click that ends a drag.
 */
export function useDragScroll() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    let pointerId = null;
    let startX = 0;
    let startY = 0;
    let startLeft = 0;
    let lastX = 0;
    let velocity = 0;
    let lastT = 0;
    let dragging = false;
    let suppressClick = false;
    let snaps = false;

    const onDown = (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      if (el.scrollWidth <= el.clientWidth + 1) return;
      pointerId = e.pointerId;
      startX = lastX = e.clientX;
      startY = e.clientY;
      startLeft = el.scrollLeft;
      lastT = performance.now();
      velocity = 0;
      dragging = false;
      snaps = getComputedStyle(el).scrollSnapType.startsWith('x');
    };

    const onMove = (e) => {
      if (e.pointerId !== pointerId) return;
      const dx = e.clientX - startX;
      if (!dragging) {
        const dy = e.clientY - startY;
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          pointerId = null; // vertical: the page scroller (useMouseDragPageScroll) takes it
          return;
        }
        dragging = true;
        el.setPointerCapture(pointerId);
        el.classList.add('is-dragging');
      }
      const now = performance.now();
      velocity = (e.clientX - lastX) / Math.max(1, now - lastT);
      lastX = e.clientX;
      lastT = now;
      el.scrollLeft = startLeft - dx;
    };

    const onUp = (e) => {
      if (e.pointerId !== pointerId) return;
      pointerId = null;
      if (!dragging) return;
      dragging = false;
      suppressClick = true;
      setTimeout(() => (suppressClick = false), 0);

      // Where to land: the nearest card, nudged one card in the direction of a quick flick.
      const fling = Math.abs(velocity) > 0.4 ? -Math.sign(velocity) : 0;
      let target = el.scrollLeft - velocity * 200;
      if (snaps) {
        const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
        const points = [...el.children].map((c) => c.offsetLeft - pad);
        let i = points.reduce((best, p, idx) => (Math.abs(p - el.scrollLeft) < Math.abs(points[best] - el.scrollLeft) ? idx : best), 0);
        if (fling && Math.abs(points[i] - el.scrollLeft) < 40) i += fling;
        else if (fling > 0 && points[i] < el.scrollLeft) i += 1;
        else if (fling < 0 && points[i] > el.scrollLeft) i -= 1;
        i = Math.max(0, Math.min(points.length - 1, i));
        target = points[i];
      }
      el.scrollTo({ left: target, behavior: 'smooth' });
      // Keep snapping off until the smooth scroll has landed.
      setTimeout(() => el.classList.remove('is-dragging'), 350);
    };

    const onClick = (e) => {
      if (suppressClick) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    const onDragStart = (e) => e.preventDefault();

    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    el.addEventListener('click', onClick, true);
    el.addEventListener('dragstart', onDragStart);
    return () => {
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      el.removeEventListener('click', onClick, true);
      el.removeEventListener('dragstart', onDragStart);
    };
  }, []);

  return ref;
}

/** Props for an <img> that fades in once loaded (also when it was already cached). */
export function useFadeImage() {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth) setLoaded(true);
  }, []);
  return { ref, onLoad: () => setLoaded(true), className: `fade-img${loaded ? ' is-loaded' : ''}` };
}
