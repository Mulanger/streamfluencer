import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from './Icons.jsx';

export function Logo({ as: Tag = 'span', className = '' }) {
  return (
    <Tag className={`logo ${className}`}>
      stream<span>fluencer</span>
    </Tag>
  );
}

function NavItem({ to, label, Icon, end, labelClass }) {
  const { pathname } = useLocation();
  // Like a native tab bar: tapping the tab you are on scrolls back to the top.
  const onClick = (e) => {
    if (pathname === to) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  return (
    <NavLink
      to={to}
      end={end}
      aria-label={label}
      onClick={onClick}
      className={({ isActive }) => (isActive ? 'active' : undefined)}
    >
      {({ isActive }) => (
        <>
          <Icon active={isActive} />
          <span className={labelClass}>{label}</span>
        </>
      )}
    </NavLink>
  );
}

/** Desktop top bar: sections left, logo centred, personal items right. */
export function SiteHeader() {
  const left = NAV_ITEMS.slice(0, 3);
  const right = NAV_ITEMS.slice(3);
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <nav aria-label="Sections" className="top-nav top-nav--left">
          {left.map((item) => (
            <NavItem key={item.to} {...item} labelClass="top-nav__label" />
          ))}
        </nav>
        <Link to="/" className="logo site-header__logo" aria-label="streamfluencer, home">
          stream<span>fluencer</span>
        </Link>
        <nav aria-label="Personal" className="top-nav top-nav--right">
          {right.map((item) => (
            <NavItem key={item.to} {...item} labelClass="top-nav__label" />
          ))}
        </nav>
      </div>
    </header>
  );
}

/** Mobile tab bar from the mobile design. Hidden on desktop. */
export function BottomNav() {
  return (
    <nav aria-label="Main" className="bottom-nav">
      {NAV_ITEMS.map((item) => (
        <NavItem key={item.to} {...item} />
      ))}
    </nav>
  );
}

export function SectionHead({ title, to, className = '', icon = null }) {
  return (
    <div className={`section-head ${className}`}>
      <h2>
        {title}
        {icon}
      </h2>
      {to && (
        <Link to={to} className="view-all">
          View all
        </Link>
      )}
    </div>
  );
}

export function PageHead({ title, sub }) {
  return (
    <div className="page-head">
      <h1>{title}</h1>
      {sub && <p>{sub}</p>}
    </div>
  );
}

export function EmptyState({ Icon, title, text, action }) {
  return (
    <div className="empty">
      <span className="empty__icon">
        <Icon />
      </span>
      <h2>{title}</h2>
      <p>{text}</p>
      {action}
    </div>
  );
}
