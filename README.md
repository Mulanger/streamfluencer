# Streamfluencer

News about the streamers you follow. React + Vite front end, Supabase for content, Fly.io for hosting.

**Live:** https://streamfluencer.fly.dev (deploys automatically on every push to `main`)

- **Mobile (< 768 px):** follows the mobile design (Home, Article, Streamer profile, bottom tab bar).
- **Desktop (≥ 768 px):** follows the desktop design (top nav with centred logo, card grids, 21:9 article hero).

See **[docs/PROJECT.md](docs/PROJECT.md)** for the full setup log: what has been built, how the infrastructure is configured, and what is left to do.

## Run locally

Requires [Node.js](https://nodejs.org) 20.19+ (or 22.12+).

**Windows:** double-click `start.bat`. It creates `.env` if missing, installs packages and opens http://localhost:5173.

**Any OS:**

```bash
cp .env.example .env   # then fill in the Supabase values (see below)
npm install
npm run dev            # http://localhost:5173
```

| Command           | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Dev server with hot reload                |
| `npm run build`   | Production build to `dist/`               |
| `npm run preview` | Serves the production build on port 4173  |

### Environment variables

| Variable                        | Where to find it                                          |
| ------------------------------- | --------------------------------------------------------- |
| `VITE_SUPABASE_URL`             | Supabase → Project Settings → API Keys (project URL)      |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase → Project Settings → API Keys → Publishable key |
| `VITE_SITE_URL`                 | Public URL of the site                                    |

Without the Supabase variables the site still runs, using the bundled content in `src/fallbackContent.js`.

## Pages

| Path              | Page                                              |
| ----------------- | ------------------------------------------------- |
| `/`               | Home – stories, Breaking News, Latest News        |
| `/article/:id`    | Article                                           |
| `/streamer/:id`   | Streamer profile                                  |
| `/news`           | All news ("View all")                             |
| `/discover`       | Streamers + filter by topic                       |
| `/bookmarks`      | Saved articles                                    |
| `/notifications`  | New stories about followed streamers              |
| `/audio`          | Coming soon                                       |

## Project structure

```
src/
  main.jsx              routes + app shell
  content.jsx           loads streamers/articles from Supabase (falls back to bundled content)
  data.js               read helpers used by the pages
  fallbackContent.js    bundled copy of the seed content
  store.jsx             bookmarks + follows (localStorage)
  lib/supabase.js       Supabase client
  lib/time.js           "2 hours ago" formatting
  pages/                Home, Article, Profile, Discover, Bookmarks, …
  components/           nav, cards, icons
  styles.css            all styling – mobile first, desktop in @media (min-width: 768px)
public/images/          images from the design
supabase/migrations/    database schema (run in order)
supabase/seed.sql       initial content
Dockerfile, nginx.conf  production image (static build served by nginx)
fly.toml                Fly.io app config
.github/workflows/      deploy to Fly.io on push to main
```
