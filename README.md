# NewsApp — Next.js 14

---

## 📬 Submission Note

| | Link |
|---|---|
| 🔗 **GitHub Repository** | https://github.com/Bhumika955/React-native-news-app |
| 🚀 **Deployment Link** | https://react-native-news-app-peach.vercel.app/ |
| 🎥 **Demo Video** | https://drive.google.com/file/d/1mwmAJlkk99JOyvXzc-Zn6TdUDSGnin3i/view?usp=sharing |

---

## Quick Start

```powershell
npm install
npm run dev
# Open http://localhost:3000
```

> Works instantly with **mock data** — no API key needed.

## Connecting a Real API

Open `src/services/newsApi.ts` and replace:
```ts
const API_KEY = 'YOUR_GNEWS_API_KEY';
```
Get a free key at https://gnews.io (100 req/day free tier).

## Features

| Feature | Implementation |
|---|---|
| 4 screens | Home, Search, Bookmarks, Article Detail |
| Category-wise news | 7 categories — Top, Tech, Business, Sports, Entertainment, Health, Science |
| Infinite scroll | IntersectionObserver — no scroll listeners |
| Debounced search | 500ms debounce, fires on keystroke |
| Recent searches | Persisted to localStorage via redux-persist |
| Bookmarks | Persisted to localStorage, survive page refresh |
| Stale data refresh | visibilitychange event — refreshes if tab inactive more than 5 min |
| Loading states | Skeleton cards with Tailwind animate-pulse |
| Error handling | Error banners with retry button |

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with Navbar + StoreProvider
│   ├── page.tsx                # Home — feed, categories, infinite scroll
│   ├── search/page.tsx         # Search — debounced, recent searches
│   ├── bookmarks/page.tsx      # Saved articles
│   └── article/[id]/page.tsx   # Article detail
├── components/
│   ├── layout/Navbar.tsx
│   └── ui/                     # ArticleCard, CategoryTabs, primitives
├── hooks/                      # useDebounce, useInfiniteScroll, usePageVisibility, redux
├── services/newsApi.ts         # GNews API + category-wise mock data
├── store/
│   ├── Provider.tsx            # Client-side Redux provider for Next.js
│   ├── index.ts                # Store + persistor (SSR-safe localStorage)
│   └── slices/                 # newsSlice, searchSlice, bookmarksSlice
├── lib/formatDate.ts
└── types/index.ts
```

## Key Technical Decisions

| Decision | Why |
|---|---|
| Next.js App Router | File-based routing, React Server Components, better SEO |
| 'use client' on interactive pages | Pages with Redux/hooks must be client components |
| SSR-safe redux-persist storage | Noop storage on server prevents hydration mismatch |
| sessionStorage for article data | Passes article to detail page without extra API call |
| IntersectionObserver | More performant than scroll listeners for infinite load |
| Tailwind CSS | Zero-runtime styling, purged in production |
| Category-specific mock data | Each category shows relevant news without API key |

## Improvements With More Time

- Server-side data fetching with Next.js fetch + ISR for better SEO
- PWA with service worker for offline reading
- Dark mode via Tailwind dark: classes
- Unit tests with Jest + React Testing Library
- E2E tests with Playwright
- Virtual list for very large feeds
- Toast notifications for bookmark actions
- Real API integration with GNews / NewsAPI