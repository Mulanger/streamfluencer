const line = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const HOUSE = 'M4 10.4 12 4l8 6.4V19a1.6 1.6 0 0 1-1.6 1.6H5.6A1.6 1.6 0 0 1 4 19z';
const BOOKMARK = 'M7 4h10a1 1 0 0 1 1 1v15.2l-6-4-6 4V5a1 1 0 0 1 1-1z';

export function HomeIcon({ active }) {
  if (active) {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={HOUSE} fill="currentColor" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M10.2 16.4h3.6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...line}>
      <path d={HOUSE} />
      <path d="M10.2 16.4h3.6" />
    </svg>
  );
}

export function DiscoverIcon({ active }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...line}>
      <circle cx="12" cy="12" r="8.6" />
      <path d="m15.2 8.8-1.9 4.5-4.5 1.9 1.9-4.5z" fill={active ? 'currentColor' : 'none'} />
    </svg>
  );
}

export function AudioIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...line}>
      <path d="M4.5 15.5V12a7.5 7.5 0 0 1 15 0v3.5" />
      <rect x="3.8" y="13.6" width="4.2" height="6.4" rx="1.6" />
      <rect x="16" y="13.6" width="4.2" height="6.4" rx="1.6" />
    </svg>
  );
}

export function BookmarkIcon({ active, strokeWidth = 1.6 }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...line} strokeWidth={strokeWidth}>
      <path d={BOOKMARK} fill={active ? 'currentColor' : 'none'} />
    </svg>
  );
}

export function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...line}>
      <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.6 1.9H4.4z" />
      <path d="M10 20.6a2.1 2.1 0 0 0 4 0" />
    </svg>
  );
}

export function BoltIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M13.4 2.2 4.6 13.3c-.4.5 0 1.2.6 1.2h5.5l-1.2 7.1c-.1.7.8 1 1.2.5l8.7-11.2c.4-.5 0-1.2-.6-1.2h-5.4l1.1-7c.1-.7-.8-1-1.1-.5z" fill="currentColor" />
    </svg>
  );
}

export function BackIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...line} strokeWidth="2">
      <path d="m14.5 5.5-6.5 6.5 6.5 6.5" />
    </svg>
  );
}

export function MoreIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <circle cx="5.5" cy="12" r="1.7" />
      <circle cx="12" cy="12" r="1.7" />
      <circle cx="18.5" cy="12" r="1.7" />
    </svg>
  );
}

export function MessageIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...line}>
      <path d="M12 4.5c4.7 0 8.5 3.1 8.5 7s-3.8 7-8.5 7c-1 0-2-.1-2.9-.4L5 19.6l1.2-3.5c-1.7-1.3-2.7-2.9-2.7-4.6 0-3.9 3.8-7 8.5-7z" />
      <circle cx="8.4" cy="11.5" r="0.6" fill="currentColor" />
      <circle cx="12" cy="11.5" r="0.6" fill="currentColor" />
      <circle cx="15.6" cy="11.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export const NAV_ITEMS = [
  { to: '/', label: 'Home', Icon: HomeIcon, end: true },
  { to: '/discover', label: 'Discover', Icon: DiscoverIcon },
  { to: '/audio', label: 'Audio', Icon: AudioIcon },
  { to: '/bookmarks', label: 'Bookmark', Icon: BookmarkIcon },
  { to: '/notifications', label: 'Notification', Icon: BellIcon },
];
