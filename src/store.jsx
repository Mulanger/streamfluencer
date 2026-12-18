import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const StoreContext = createContext(null);

function load(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || {};
  } catch {
    return {};
  }
}

function usePersisted(key) {
  const [value, setValue] = useState(() => load(key));
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable – keep state in memory only */
    }
  }, [key, value]);
  return [value, setValue];
}

/**
 * Bookmarks and follows, kept in localStorage so they survive a reload.
 * As in the design, every streamer starts out as "Following".
 */
export function StoreProvider({ children }) {
  const [saved, setSaved] = usePersisted('sf:saved'); // { [articleId]: savedAt }
  const [unfollowed, setUnfollowed] = usePersisted('sf:unfollowed'); // { [streamerId]: true }

  const toggleSave = useCallback(
    (id) =>
      setSaved((s) => {
        const next = { ...s };
        if (next[id]) delete next[id];
        else next[id] = Date.now();
        return next;
      }),
    [setSaved],
  );

  const toggleFollow = useCallback(
    (sid) => setUnfollowed((u) => ({ ...u, [sid]: !u[sid] })),
    [setUnfollowed],
  );

  const value = useMemo(
    () => ({
      isSaved: (id) => Boolean(saved[id]),
      savedIds: Object.keys(saved).sort((a, b) => saved[b] - saved[a]),
      toggleSave,
      isFollowing: (sid) => !unfollowed[sid],
      toggleFollow,
    }),
    [saved, unfollowed, toggleSave, toggleFollow],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  return useContext(StoreContext);
}
