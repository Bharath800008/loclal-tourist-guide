# Local Tourist Guide

An installable, offline-capable Progressive Web App for discovering tourist places, checking live weather, reading/writing reviews, and saving spots for offline access.

Built with React (Vite), Tailwind CSS, React Router, Framer Motion, Leaflet/OpenStreetMap, Firebase (Auth, Firestore, Storage, Cloud Messaging), and IndexedDB.

---

## What's included

This is a real, runnable scaffold covering the app's full core flow end-to-end:

- **Home** — hero, search, categories, popular/featured places, live weather widget, travel tip
- **Explore** — search, category/rating filters, sort, "load more" pagination, favoriting
- **Tourist Details** — image gallery, description, hours/tickets/facilities, interactive map, directions link, weather, reviews (add/read), save-offline button, share
- **Nearby** — GPS-based distance sorting + map of attractions around you
- **Weather** — current conditions + 7-day forecast (OpenWeather)
- **Saved Places** — everything saved to IndexedDB, works fully offline
- **Login / Register** — Firebase Email + Google auth, forgot password
- **Profile / Settings** — dark mode, language selector, cache management, logout
- **Admin Dashboard** — add/edit/delete tourist places against Firestore, basic stats
- **PWA**: Web App Manifest, service worker (via `vite-plugin-pwa`), offline fallback page, install prompt, runtime caching for map tiles / weather / Firestore

## Project structure

```text
src/
  components/     Reusable UI: Navbar, Footer, TouristCard, MapView, WeatherCard, etc.
  pages/          Route-level views: Home, Explore, TouristDetails, Weather, ...
  services/       firebase.js, weather.js, indexeddb.js, maps.js
  hooks/          useAuth, useOffline, useLocation, useWeather
  context/        AuthContext, ThemeContext
  utils/          constants.js, helpers.js
  data/           mockPlaces.js (demo dataset)
  App.jsx         Route definitions
  main.jsx        App entry point / providers
public/
  icons/          PWA icons
  offline.html    Offline fallback page
vite.config.js    Vite + PWA plugin configuration (manifest, caching strategy)
firestore.rules   Sample security rules
.env.example      Environment variable template
```

---

## Offline behavior

- **Service worker** (via `vite-plugin-pwa`) precaches the app shell and runtime-caches OpenStreetMap tiles, OpenWeather responses, and Firestore reads.
- **IndexedDB** (`src/services/indexeddb.js`) stores saved places, a weather cache, search history, and favorites, so the Saved Places page and previously viewed weather work with zero network.
- When the browser goes offline, `OfflineBanner` shows a persistent notice, and any navigation that can't be served from the cache falls back to `public/offline.html`.

---

## Accessibility & performance notes

- Focus outlines are preserved (`:focus-visible`) and interactive elements have `aria-label`s.
- Images use `loading="lazy"`.
- Routes are simple enough for React Router's default code-splitting-friendly structure; for a larger app, convert `App.jsx` route elements to `React.lazy()` imports.
- Run `npm run build && npx serve dist` and audit with Lighthouse to check Performance/Accessibility/Best Practices/PWA scores once you've swapped in your own Firebase data and real icons — icon quality and real network content affect these scores significantly.

---

## License

Sample/demo project — adapt freely for your own use.
