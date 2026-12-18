import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, Outlet, RouterProvider, ScrollRestoration, useLocation } from 'react-router-dom';
import { StoreProvider } from './store.jsx';
import { ContentProvider } from './content.jsx';
import { PageSkeleton } from './components/Skeleton.jsx';
import { BottomNav, SiteHeader } from './components/Chrome.jsx';
import { useMouseDragPageScroll } from './hooks.js';
import Home from './pages/Home.jsx';
import Article from './pages/Article.jsx';
import Profile from './pages/Profile.jsx';
import NotFound from './pages/NotFound.jsx';
import { Audio, Bookmarks, Discover, News, Notifications } from './pages/Other.jsx';
import './styles.css';

function Layout() {
  const { pathname } = useLocation();
  useMouseDragPageScroll();
  // Article and profile are full-screen on mobile (no tab bar), as in the design.
  const isDetail = /^\/(article|streamer)\//.test(pathname);
  const isProfile = pathname.startsWith('/streamer/');
  return (
    <div className={`app ${isDetail ? 'app--detail' : 'app--tabs'}${isProfile ? ' app--profile' : ''}`}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <ContentProvider fallback={<PageSkeleton pathname={pathname} />}>
          <Outlet />
        </ContentProvider>
      </main>
      {!isDetail && <BottomNav />}
      <ScrollRestoration />
    </div>
  );
}

// Remount on id change so per-page state (expanded bio, image fade-in, toast) resets.
function ProfileRoute() {
  const { pathname } = useLocation();
  return <Profile key={pathname} />;
}

function ArticleRoute() {
  const { pathname } = useLocation();
  return <Article key={pathname} />;
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/article/:id', element: <ArticleRoute /> },
      { path: '/streamer/:id', element: <ProfileRoute /> },
      { path: '/news', element: <News /> },
      { path: '/discover', element: <Discover /> },
      { path: '/audio', element: <Audio /> },
      { path: '/bookmarks', element: <Bookmarks /> },
      { path: '/notifications', element: <Notifications /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <StoreProvider>
      <RouterProvider router={router} />
    </StoreProvider>
  </StrictMode>,
);
