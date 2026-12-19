# Streamfluencer – project log

Running record of what has been built and how the project is set up. Newest entries at the bottom of the log; the reference sections reflect the current state.

---

## Current state (2026-12-18)

| Area        | Status | Notes |
| ----------- | ------ | ----- |
| Front end   | ✅ Done | React 19 + Vite, mobile and desktop designs implemented |
| Repository  | ✅ Done | https://github.com/Mulanger/streamfluencer (`main`) |
| Database    | ✅ Done | Supabase project created, schema + seed applied, RLS on |
| App ↔ DB    | ✅ Done | Content is loaded from Supabase; bundled content as fallback |
| Hosting     | ✅ Live | https://streamfluencer.fly.dev – deploys automatically on every push to `main` |
| Auth        | ⬜ Not started | Tables for per-user bookmarks/follows exist; UI still uses localStorage |

---

## Reference

### Supabase

| Setting        | Value |
| -------------- | ----- |
| Organization   | Streamfluencer |
| Project        | Mulanger's Project |
| Project ref    | `fuduaqbtdnmnnpqpqyoh` |
| Region         | eu-west-1 (Ireland) |
| Plan           | Free |
| API URL        | `https://fuduaqbtdnmnnpqpqyoh.supabase.co` |
| Dashboard      | https://supabase.com/dashboard/project/fuduaqbtdnmnnpqpqyoh |

**Keys**

- The site uses the **publishable key** (`sb_publishable_…`). It is safe in the browser because every table has Row Level Security. It is in `fly.toml` and in your local `.env`.
- The **secret key** (`sb_secret_…`) is never used by the front end and must never be committed or put in a `VITE_` variable.
- Supabase retires the legacy `anon`/`service_role` keys in early 2027; this project already uses the new key types.

**Schema** (`supabase/migrations/`)

| Table       | Purpose | Access (RLS) |
| ----------- | ------- | ------------ |
| `streamers` | Streamer profiles (`id`, `username`, `tag`, `avatar_url`, `banner_url`, `bio`, `position`) | Anyone can read |
| `articles`  | News articles (`streamer_id`, `category`, `image_url`, `image_position`, `title`, `lead`, `highlight`, `body text[]`, `read_minutes`, `is_breaking`, `published_at`) | Anyone can read |
| `bookmarks` | `(user_id, article_id)` | Signed-in user: own rows only |
| `follows`   | `(user_id, streamer_id)` | Signed-in user: own rows only |

Nobody can write `streamers`/`articles` through the public API (verified: anonymous insert → 401). Content is edited in the Supabase Table Editor or SQL editor.

How the front end maps it: `is_breaking = true` → Breaking News; everything else → Latest News, newest first by `published_at`. "2 hours ago" is calculated from `published_at`. Stories are ordered by `position`.

**Re-creating the database** (new project or local Supabase): run the migrations in filename order, then `supabase/seed.sql`, in the SQL editor (or `supabase db reset` with the Supabase CLI).

### Fly.io

| Setting  | Value |
| -------- | ----- |
| Account  | kevin-sjoberg (org `personal`) |
| Plan     | Free – $5 of usage/month, up to 3 Machines; no card on file |
| App name | `streamfluencer` (in `fly.toml`; change it there if the name is taken) |
| Region   | `fra` (Frankfurt) – Fly no longer provisions new machines in `arn` (Stockholm) |
| Machine  | 1 × shared-cpu-1x, 256 MB (`--ha=false`), stops when idle, starts on request |
| URL      | https://streamfluencer.fly.dev |
| IPs      | shared IPv4 66.241.124.123, dedicated IPv6 2a09:8280:1::25e:c437:0 |

The image is built by Fly's remote builder from the `Dockerfile`: Node builds the static site, nginx serves it on port 8080 with SPA fallback (`/article/…` etc. → `index.html`), long-lived caching for `/assets/`, and a `/healthz` endpoint for health checks.

Build-time config (Supabase URL, publishable key, site URL) lives in `[build.args]` in `fly.toml`. These are public values.

**Continuous deployment:** `.github/workflows/fly-deploy.yml` runs on every push to `main` (or manually from the Actions tab). It creates the app on the first run if it does not exist, then runs `flyctl deploy --remote-only`. It needs a GitHub repository secret `FLY_API_TOKEN`; until it exists the job is skipped (shows as green, does nothing).

### Local development

- Local copy: `D:\streamfluencer\website` (git repo tracking `origin/main`).
- `.env` is git-ignored; `.env.example` is the template.
- `start.bat` creates `.env` if missing, runs `npm install` and starts the dev server.
- Design source: `D:\streamfluencer\design-full` (unzipped `Streamfluencer-project-full.zip`). `D:\streamfluencer\design` is an older export without desktop and can be deleted.

---

## To do

**To finish hosting**
1. ~~Create a Fly.io org token and save it as the GitHub secret `FLY_API_TOKEN`.~~ Done.
2. ~~First deploy.~~ Done – live at https://streamfluencer.fly.dev.
3. In Supabase → Authentication → URL Configuration, set Site URL to the Fly URL (needed once auth is added).
4. If usage grows past the free $5/month, Fly will need a payment card. *Owner: you.*

**Product**
- User accounts (Supabase Auth) and moving bookmarks/follows from localStorage to the `bookmarks`/`follows` tables.
- Move images to Supabase Storage so new articles can be added without a deploy.
- A simple admin/editor flow for publishing articles.
- Real pages for Audio and Messages (not designed yet).
- Custom domain on Fly.io.

---

## Log

### 2026-12-18 – Site built from the design
- Found the design export (`Streamfluencer-project.zip`, mobile only). The zip contained no images; the 24 originals were pulled from the Claude Design project instead.
- Built a React + Vite site: Home, Article, Streamer profile per the mobile design.
- Desktop design added to the project later (`Streamfluencer-project-full.zip`); desktop layout rebuilt to follow it exactly (breakpoint 768 px; labels hidden 768–860 px as in the design).
- Extra pages in the same style so nav items lead somewhere: Discover, Bookmarks, Notifications, Audio (coming soon), All News, 404.
- Bookmarks and follows persisted in localStorage.
- Tested with Playwright at 390 px, 820 px and 1440 px: navigation, bookmarks, follow toggle, Read More, scroll restoration, deep links, 404.

### 2026-12-18 – Repository and environment
- `.env.example` (committed) and `.env` (local, git-ignored).
- Initial commit pushed to `Mulanger/streamfluencer` on `main`.
- `D:\streamfluencer\website` turned into a git repo tracking `origin/main`.

### 2026-12-18 – Supabase
- Signed in (by you) and project created in the Streamfluencer org.
- Applied `20261218120000_init.sql` (tables, indexes, RLS policies) and `seed.sql` (6 streamers, 12 articles) via the SQL editor.
- Applied `20261218130000_streamer_position.sql` (story order).
- Verified through the public API: 12 articles in the right order, 6 streamers, anonymous writes rejected, bookmarks not readable anonymously.
- Front end now loads content from Supabase (`src/content.jsx`). Falls back to bundled content if env vars are missing, the request fails or takes over 6 s. Tested all three paths.
- Env var renamed from `VITE_SUPABASE_ANON_KEY` to `VITE_SUPABASE_PUBLISHABLE_KEY` to match Supabase's new key types.

### 2026-12-18 – Fly.io prepared
- Signed in (by you); account has no apps yet. Free plan, account in good standing, no card needed for this size.
- Added `Dockerfile`, `nginx.conf`, `.dockerignore`, `fly.toml` and the GitHub Actions deploy workflow.

### 2026-12-18 – Deploy token
- Org token `github-actions-streamfluencer` (full deploy access, org `personal`) created in the Fly dashboard after your identity check, and saved by you as the GitHub Actions secret `FLY_API_TOKEN`. The token value is not stored anywhere else. To revoke it: Fly dashboard → Tokens.
- First deploy triggered by pushing this entry.
- First deploy: app `streamfluencer` created, image built (20 MB), IPs allocated, but the machine failed to start: region `arn` is deprecated for new resources. Switched to `fra` and to a single machine (`--ha=false`). Also bumped `actions/checkout` to v5 (Node 20 deprecation warning).
- Second deploy succeeded: 1 machine in `fra`, live at https://streamfluencer.fly.dev. Verified in a browser: content loads from Supabase, article and profile deep links work, images load, `/healthz` returns 200.

### 2026-12-18 – Mobile scrolling and feel
- Horizontal rows (Breaking News, stories, Discover streamers and topic chips) can be dragged with the mouse, snap to the nearest card and flick to the next one (`useDragScroll` in `src/hooks.js`). Touch devices keep native scrolling (verified with simulated touch).
- In the mobile layout, click-and-drag with the mouse scrolls the page vertically with momentum (`useMouseDragPageScroll`), so narrow desktop windows and the preview pane behave like a phone. Drag direction is decided from the first pixels; a drag never counts as a click. Article text stays selectable; desktop is unchanged.
- Sideways swipes in rows no longer trigger browser back/forward (`overscroll-behavior-x: contain`).
- App feel on mobile: press feedback on cards and buttons, no text selection or long-press menu on cards and nav, no double-tap-zoom delay.
- Tapping the current tab in the nav scrolls to the top.
- Profile "View all" now opens `/news?streamer=<id>` (that streamer's news, with a chip to clear the filter).
- Fixed 32 px sideways overflow on the profile page at 320 px wide; checked all pages at 320, 360 and 390 px.
- **Feeds scroll inside their own box on mobile** (`FeedBox` in `src/components/Cards.jsx`): Latest News on Home, All News / View all, the streamer profile's Latest News and the Discover "Browse by topic" list. Max height `min(58dvh, 520px)`, `overscroll-behavior: contain` so the page stays still while the feed scrolls, and a fade at the top/bottom edge while there is more to scroll. Changing the topic filter scrolls the box back to the top. Desktop keeps the normal grid. Verified with simulated touch at 390×844: the feed scrolls to its end with 0 px page movement.

### 2026-12-18 – Breaking News feel and loading skeletons
- Breaking News heading has a red lightning bolt with a lightning-style flicker; each breaking card shows "Right now" with a pulsing red dot (bottom right, replaces "x hours ago" on those cards). Both respect reduced motion.
- Loading skeletons (`src/components/Skeleton.jsx`): while content loads, the header, tab bar and static headings render immediately and shimmering placeholders fill in for the data, one skeleton per page type (Home, Article, Profile, list pages). Placeholders reuse the real layout classes, measured to land within 0–4 px of the real content (article titles vary with length). Back button works during loading.
- Skeletons only appear if loading takes longer than 120 ms, so fast loads never flash. Content fades in when ready; card, article and banner images fade in when loaded.
- Local testing: `http://localhost:5173/?slow=3000` delays content by 3 s (dev builds only, ignored in production).
- `ContentProvider` moved inside the router layout so nav and headings render before data.

### 2026-12-19 – Feed hands scrolling back to the page
- Feed boxes now use `overscroll-behavior-y: auto`: mid-feed the page still stays still, but once the feed reaches its top (or bottom), continuing to swipe scrolls the page, so you can swipe all the way back up to the top of the page. Previously the feed stopped at its top and the page did not follow.
- Mouse drag in the mobile layout does the same: the part of a drag past the feed's edge moves the page, and momentum glides on into the page.
- Verified with simulated touch at 390×844 and mouse drag at 483 px.
