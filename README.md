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
## License

Sample/demo project — adapt freely for your own use.
