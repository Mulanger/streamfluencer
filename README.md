# Streamfluencer – webbplats

Byggd från designen i `Streamfluencer-project-full.zip`:

- **Mobil (under 768 px):** Home, Article och Streamer profile enligt mobildesignen (390 × 844), med flikmenyn längst ner.
- **Desktop (från 768 px):** samma tre sidor enligt desktopdesignen (1440 px, innehåll max 1240 px), med toppmenyn och loggan i mitten. Mellan 768 och 860 px döljs menytexterna och bara ikonerna visas, precis som i designen.

## Starta på localhost

Kräver [Node.js](https://nodejs.org) 20.19 eller senare (eller 22.12+).

**Enklast:** dubbelklicka på `start.bat`. Första gången installeras paketen (tar en minut), sedan öppnas sajten i webbläsaren.

**Eller i en terminal i den här mappen:**

```
npm install
npm run dev
```

Öppna sedan http://localhost:5173

Andra kommandon:

| Kommando          | Vad det gör                                   |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Utvecklingsserver med live-uppdatering        |
| `npm run build`   | Bygger färdig sajt till `dist/`               |
| `npm run preview` | Visar det byggda resultatet på localhost:4173 |

## Sidor

| Adress              | Sida                                               |
| ------------------- | -------------------------------------------------- |
| `/`                 | Home (stories, Breaking News, Latest News)         |
| `/article/m1`       | Artikel (alla 12 artiklar har egna adresser)       |
| `/streamer/mira`    | Streamerprofil (mira, kai, theo, jay, lina, erik)  |
| `/news`             | Alla nyheter (dit "View all" leder)                |
| `/discover`         | Streamers och filtrering per ämne                  |
| `/bookmarks`        | Sparade artiklar                                   |
| `/notifications`    | Nya artiklar om streamers du följer                |
| `/audio`            | "Coming soon"                                      |

Discover, Bookmarks, Notifications, Audio och All News finns inte i designen. De är byggda i samma stil så att menyknapparna leder någonstans.

Bokmärken och följ/avfölj sparas i webbläsarens localStorage.

## Struktur

```
public/images/      bilderna från designen (avatars, banners, articles)
src/data.js         streamers och artiklar
src/styles.css      all styling – mobil först, desktop i @media (min-width: 768px)
src/pages/          Home, Article, Profile + extrasidorna
src/components/     meny, kort, ikoner
src/store.jsx       bokmärken och följ-status
```

Accentfärgen ändras i `src/styles.css` (`--accent`).
