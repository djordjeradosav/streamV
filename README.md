# 🎬 StreamVault — Netflix-Style Streaming Platform

A full-featured streaming platform built with **React 18 + TypeScript + Vite**.

---

## 📁 Project Structure

```
streamvault/
├── index.html                  ← App entry HTML
├── package.json                ← Dependencies & scripts
├── tsconfig.json               ← TypeScript config
├── tsconfig.node.json          ← TypeScript config for Vite
├── vite.config.ts              ← Vite bundler config
└── src/
    ├── main.tsx                ← React root mount
    ├── App.tsx                 ← Root component + page router
    ├── types/
    │   └── index.ts            ← All TypeScript interfaces
    ├── data/
    │   └── movies.ts           ← Movie data + helper functions
    ├── context/
    │   └── AppContext.tsx      ← Global state (useReducer)
    ├── hooks/
    │   └── index.ts            ← Custom hooks (scroll, debounce, etc.)
    ├── styles/
    │   └── global.css          ← CSS variables, animations, resets
    ├── components/
    │   ├── Navbar.tsx          ← Fixed nav with search + user menu
    │   ├── Hero.tsx            ← Auto-cycling hero with progress bar
    │   ├── MovieCard.tsx       ← Poster card with hover effects
    │   ├── CategoryRow.tsx     ← Horizontal scrollable movie row
    │   ├── VideoPlayer.tsx     ← Full-screen simulated player
    │   └── Footer.tsx          ← Site footer
    └── pages/
        ├── HomePage.tsx        ← Home: Hero + category rows
        ├── BrowsePage.tsx      ← Browse: genre filter + grid
        ├── MyListPage.tsx      ← Saved movies + continue watching
        ├── SearchPage.tsx      ← Live search with suggestions
        └── MoviePage.tsx       ← Full movie detail page
```

---

## 🚀 Step-by-Step Setup

### Prerequisites

Before you start, make sure you have:

- **Node.js v18+** installed → [nodejs.org](https://nodejs.org)
- **npm** (comes with Node.js) or **yarn** / **pnpm**
- A code editor — we recommend **VS Code** → [code.visualstudio.com](https://code.visualstudio.com)

Check your Node version:
```bash
node --version   # should be v18.0.0 or higher
npm --version    # should be v9+ 
```

---

### Step 1 — Unzip the project

Unzip the downloaded file, then open your terminal and navigate into it:

```bash
cd streamvault
```

---

### Step 2 — Install dependencies

```bash
npm install
```

This installs React, TypeScript, Vite, and React Router. It should take ~30 seconds. You'll see a `node_modules/` folder appear.

---

### Step 3 — Start the development server

```bash
npm run dev
```

Your terminal will show something like:

```
  VITE v5.x.x  ready in 300ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
```

Open **http://localhost:5173** in your browser. You'll see StreamVault running live! ✅

---

### Step 4 — Explore the app

The app has **5 pages** accessible from the navbar:

| Page | URL / Nav | Description |
|------|-----------|-------------|
| **Home** | Click "Home" | Hero carousel + 6 category rows |
| **Browse** | Click "Browse" | Filter by genre, sort, grid view |
| **My List** | Click "My List" | Saved titles + continue watching |
| **Search** | Search bar | Live search with suggestions |
| **Movie Detail** | Click any title | Full info, cast, related movies |

**Interactive features:**
- 🎬 Click any movie → opens detail page
- ▶️ Click Play / Play Now → opens video player  
- + / ✓ buttons → add/remove from My List
- Search bar → searches titles, genres, directors, cast
- Video player → spacebar, arrow keys, M to mute, F to fullscreen

---

### Step 5 — Build for production

When you're ready to deploy:

```bash
npm run build
```

This creates a `dist/` folder with optimised, minified files. Preview it locally:

```bash
npm run preview
```

---

## 🛠️ How to customise

### Add a new movie

Open `src/data/movies.ts` and add an entry to the `MOVIES` array:

```typescript
{
  id: 17,                             // Must be unique
  title: "My New Movie",
  year: 2024,
  genre: ["Drama", "Thriller"],       // Must match GENRES list
  rating: "R",
  score: 88,                          // 0-100
  duration: "2h 05m",
  description: "Short tagline.",
  longDescription: "Full description for the detail page.",
  backdrop: "linear-gradient(135deg, #1a0a2e 0%, #0f3460 100%)",  // CSS gradient
  poster: "linear-gradient(160deg, #e94560 0%, #533483 100%)",    // CSS gradient
  cast: ["Actor One", "Actor Two"],
  director: "Director Name",
  language: "English",
  isNew: true,          // optional — shows "NEW" badge
  trending: true,       // optional — shows on trending rows
  featured: true,       // optional — shows in hero carousel
  tags: ["Space", "Survival"],  // optional
}
```

### Add a category row

In `src/data/movies.ts`, add to the `CATEGORIES` array:

```typescript
{
  id: "horror",
  label: "Horror & Suspense",
  movieIds: [6, 13, 1, 2],  // array of movie IDs
}
```

### Change colours

Open `src/styles/global.css` and edit the CSS variables at the top:

```css
:root {
  --gold: #e8a000;       /* Primary accent colour */
  --bg: #0a0a0a;         /* Background colour */
  --bg-card: #111111;    /* Card background */
  /* ... */
}
```

### Add a real movie poster

Replace the CSS gradient `poster` with an image URL in the movie data:

```typescript
// Instead of:
poster: "linear-gradient(160deg, #e94560 0%, #533483 100%)",
// Use:
poster: "url('https://your-image-url.com/poster.jpg') center/cover",
```

---

## 🧱 Architecture explained

### State Management (`AppContext.tsx`)

Uses React's built-in `useReducer` — no external state library needed.

```
AppState {
  currentPage     ← which page is shown
  selectedMovieId ← current movie detail
  myList          ← array of saved movie IDs
  watchHistory    ← progress % per movie
  searchQuery     ← search input value
  user            ← logged-in user info
}
```

### Routing

No React Router library — uses a simple `currentPage` state variable that swaps components. This keeps the bundle small and avoids URL routing complexity.

### TypeScript

All interfaces live in `src/types/index.ts`. TypeScript will warn you if:
- You add a movie missing required fields
- You pass the wrong type to a component prop
- A function returns an unexpected type

### Custom Hooks (`src/hooks/index.ts`)

| Hook | Purpose |
|------|---------|
| `useScrolled(threshold)` | Detects scroll past Y pixels |
| `useInterval(fn, ms)` | Safe setInterval with cleanup |
| `useHover<T>()` | Hover state via ref |
| `useDebounce(value, ms)` | Debounce any value |
| `useLocalStorage(key, init)` | Persisted state |
| `useKeyPress(key, fn)` | Global keyboard handler |

---

## 🚢 Deployment

### Deploy to Vercel (recommended, free)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Build and deploy:
   ```bash
   npm run build
   vercel dist
   ```

3. Follow the prompts. Your app is live in ~60 seconds.

### Deploy to Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Drag the `dist/` folder to [netlify.com/drop](https://netlify.com/drop)

That's it!

### Deploy to GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to `package.json`:
   ```json
   "scripts": {
     "deploy": "gh-pages -d dist"
   }
   ```

3. In `vite.config.ts`, add:
   ```typescript
   base: '/streamvault/',   // your repo name
   ```

4. Build and deploy:
   ```bash
   npm run build && npm run deploy
   ```

---

## 🔧 VS Code Extensions (recommended)

Install these for a great dev experience:

- **ESLint** — code quality warnings
- **Prettier** — auto-format on save
- **TypeScript Vue Plugin** — better TS support
- **Error Lens** — inline error display

---

## ❓ Troubleshooting

**`npm install` fails with permission error:**
```bash
sudo npm install   # or use nvm to manage Node versions
```

**Port 5173 already in use:**
```bash
npm run dev -- --port 3000   # use a different port
```

**TypeScript errors on build:**
- Run `npx tsc --noEmit` to see all errors
- Most can be fixed by checking that all required Movie fields are present

**Fonts not loading:**
- Check your internet connection (Google Fonts CDN required)
- Or download the fonts and add them locally to `src/styles/`

---

## 📦 Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^18.2.0 | UI framework |
| react-dom | ^18.2.0 | DOM renderer |
| react-router-dom | ^6.22.0 | Included for future routing |
| vite | ^5.1.0 | Dev server + bundler |
| typescript | ^5.2.2 | Type safety |
| @vitejs/plugin-react | ^4.2.0 | React/JSX transform for Vite |

**Zero UI libraries. Zero CSS frameworks. Pure React + TypeScript + custom CSS.**

---

*StreamVault is a demo project for educational purposes. All movies and content are fictional.*
# streamV
# streamV
# streamV
# streamV
# streamV
