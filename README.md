# StreamVault: Streaming Platform UI

A Netflix-style streaming front end with browse rows, a hero banner, movie detail modals, search, a watchlist and a video player.

**React 19 · TypeScript · CSS Modules**

## Components

| Area | Components |
|---|---|
| Pages | `HomePage`, `BrowsePage`, `SearchPage`, `WatchlistPage`, `LoginPage` |
| UI | `Navbar`, `Hero`, `ContentRow`, `MovieCard`, `MovieModal`, `Player`, `Footer` |
| Data | `src/data/movies.ts` (typed mock catalogue), `src/types` |

Each component is styled with its own CSS Module.

> **Status: work in progress.** The components are built, and wiring them into the app router is the next step.

## Run locally

```bash
npm install
npm start
```
