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

### What you'll need to finish yourself

This scaffold ships with **demo data** (`src/data/mockPlaces.js`) so every page works immediately with `npm install && npm run dev`, with no backend required. To go fully live you'll need to:

1. Create a **Firebase project** and paste your config into `.env` (see below). Then either seed Firestore manually with documents matching the `mockPlaces` shape, or swap the mock-data imports in `Explore.jsx` / `TouristDetails.jsx` / `Home.jsx` for calls to `getTouristPlaces()` / `getTouristPlaceById()` from `src/services/firebase.js`.
2. Get a free **OpenWeather API key** and add it to `.env` — the Weather page and weather widgets work as soon as this is set.
3. Generate real **app icons** (192×192 and 512×512 PNGs) to replace the placeholders in `public/icons/`.
4. Wire up **Cloud Messaging** (`initPushNotifications` in `services/firebase.js`) once you have a VAPID key, and add a `firebase-messaging-sw.js` if you want background push (foreground push already works).
5. Add **admin-role detection** to `firestore.rules` (an `Admins` collection is stubbed in) before trusting the Admin Dashboard route in production — right now `/admin` only checks that a user is logged in, not that they're an admin.
6. Flesh out remaining pages hinted at in the original brief that aren't built yet (e.g. a Travel Planner, QR-code generator, multi-language string files) — the folder structure and patterns here make each one a fairly mechanical addition.

---

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Copy the environment template and fill in your keys
cp .env.example .env

# 3. Run the dev server
npm run dev

# 4. Build for production
npm run build
npm run preview   # serve the production build locally to test PWA install/offline
```

The app runs at `http://localhost:5173`. Note that installability and full offline behavior are easiest to test against `npm run preview` (a production build), since some browsers restrict service worker behavior on the dev server.

---

## Environment variables

See `.env.example`. You need:

| Variable | Where to get it |
|---|---|
| `VITE_FIREBASE_*` | Firebase Console → Project settings → General → Your apps |
| `VITE_FIREBASE_VAPID_KEY` | Firebase Console → Project settings → Cloud Messaging → Web configuration |
| `VITE_OPENWEATHER_API_KEY` | https://openweathermap.org/api (free tier is enough) |

In the Firebase Console, enable:
- **Authentication** → Sign-in method → Google, and Email/Password
- **Firestore Database** (start in production mode, then deploy `firestore.rules`)
- **Storage** (for review/place images)
- **Cloud Messaging** (for push notifications)

Deploy the security rules with the Firebase CLI:

```bash
firebase deploy --only firestore:rules
```

---

## Firestore data model

| Collection | Purpose |
|---|---|
| `TouristPlaces` | Place documents — see `mockPlaces.js` for the exact shape (name, category, city, state, lat, lng, rating, popularity, ticketPrice, openTime, closeTime, description, images[], facilities[], contact) |
| `Categories` | Optional — if you want categories managed dynamically instead of the hardcoded list in `utils/constants.js` |
| `Reviews` | `{ placeId, userId, userName, rating, text, images[], likes, createdAt }` |
| `Favorites` | `{ userId, placeId, createdAt }`, doc ID `${userId}_${placeId}` |
| `Users` | Extra profile fields beyond what Firebase Auth stores |
| `Notifications` | Per-user notification records for Cloud Messaging |
| `Events` | Festival/event calendar entries |
| `WeatherCache` | Optional server-side cache populated by a scheduled Cloud Function, separate from the client-side IndexedDB cache this app already has |

---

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
