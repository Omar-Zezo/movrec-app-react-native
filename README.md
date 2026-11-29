# 🎬 MOVREC — Movies App

A cross-platform movie discovery app built with **React Native**, **Expo** and **TypeScript**. Browse popular movies, search the TMDB catalogue in real time, and explore detailed information about any title — all in a sleek dark UI.

> Runs on **Android**, **iOS** and **Web** from a single codebase.

---

## ✨ Features

- **Popular movies feed** — the home screen lists movies sorted by popularity, fetched from TMDB's `discover` endpoint and displayed in a 3-column poster grid.
- **Live search** — search any movie by title. Input is **debounced (500 ms)** to avoid unnecessary API calls, with loading, error and empty states.
- **Movie details screen** — poster, title, release year, runtime (formatted as `2h 15m`), rating and vote count, overview, release date, status, genres, budget, revenue, production countries and production companies.
- **Floating tab navigation** — a custom rounded bottom tab bar (Home, Search, Saved, Profile) with an animated highlight on the active tab.
- **Smart data fetching & caching** — powered by TanStack Query for automatic caching, loading and error handling.
- **File-based routing** with typed routes (Expo Router).
- **Fallback poster** for movies without an image.
- **Dark theme** styled with Tailwind CSS classes through NativeWind.

### 🚧 Planned / In progress

- [ ] Saved movies (tab UI is in place, logic not implemented yet)
- [ ] User profile (tab UI is in place, logic not implemented yet)
- [ ] Trending movies section (types already defined)

---

## 🛠️ Tech Stack

| Category | Tools |
| --- | --- |
| Framework | [React Native](https://reactnative.dev/) 0.88, [React](https://react.dev/) 19, [Expo](https://expo.dev/) SDK 58 |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Routing | [Expo Router](https://docs.expo.dev/router/introduction/) (file-based, typed routes) |
| Styling | [NativeWind](https://www.nativewind.dev/) v4 + [Tailwind CSS](https://tailwindcss.com/) v3 |
| Data fetching | [TanStack Query](https://tanstack.com/query) v5 |
| API | [The Movie Database (TMDB) API](https://developer.themoviedb.org/) |
| Animations / gestures | React Native Reanimated, Gesture Handler, Worklets |
| Navigation primitives | React Native Screens, Safe Area Context |
| Web support | React Native Web, `react-dom` |
| Build & deploy | [EAS Build](https://docs.expo.dev/build/introduction/) |
| Optimization | React Compiler (experimental) |

---

## 📁 Project Structure

```
movies-app/
├── src/app/
│   ├── _layout.tsx          # Root layout + QueryClientProvider
│   ├── global.css           # Tailwind directives
│   ├── (tabs)/
│   │   ├── _layout.tsx      # Custom floating tab bar
│   │   ├── index.tsx        # Home — popular movies
│   │   ├── search.tsx       # Search with debounce
│   │   ├── saved.tsx        # Saved movies (placeholder)
│   │   └── profile.tsx      # Profile (placeholder)
│   └── movies/
│       └── [id].tsx         # Movie details (dynamic route)
├── components/
│   ├── MovieCard.tsx        # Poster card
│   └── SearchBar.tsx        # Reusable search input
├── services/
│   └── api.ts               # TMDB client + React Query client
├── interfaces/
│   └── interfaces.d.ts      # Movie, MovieDetails, TrendingMovie types
├── constants/
│   ├── icons.ts             # Icon assets
│   └── images.ts            # Image assets
├── app.json                 # Expo configuration
├── eas.json                 # EAS Build profiles
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm or yarn
- A free [TMDB](https://www.themoviedb.org/) account and API token
- [Expo Go](https://expo.dev/go) on your phone, or an Android/iOS emulator

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/movies-app.git
cd movies-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
EXPO_PUBLIC_API_KEY=your_tmdb_read_access_token
```

> Use the **API Read Access Token** from your TMDB account settings (**Settings → API**). It is sent as a `Bearer` token.

### 4. Run the app

```bash
npm start          # Start the Expo dev server
npm run android    # Run on Android
npm run ios        # Run on iOS
npm run web        # Run in the browser
```

---

## 📜 Available Scripts

| Script | Description |
| --- | --- |
| `npm start` | Start the Expo development server |
| `npm run android` | Launch on an Android device/emulator |
| `npm run ios` | Launch on an iOS device/simulator |
| `npm run web` | Launch the web version |
| `npm run lint` | Lint the project with Expo's ESLint config |

---

## 📦 Building with EAS

Build profiles are defined in `eas.json`:

```bash
npm install -g eas-cli
eas login

eas build --profile development --platform android   # Dev client
eas build --profile preview --platform android       # Internal testing
eas build --profile production --platform all        # Store release
```
