# Readfast

IT prep feed — skim high-level topic cards, swipe right to dive deeper on what interests you.

## Concept

Each card shows **three layers of depth** on the same topic:

1. **Overview** — high-level hook (default in feed)
2. **Explain** — first swipe right
3. **Deep dive** — second swipe right

Navigate between topics with the arrows or keyboard. Save topics to revisit later in the **Saved** tab.

## Run locally (web)

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Best experienced on mobile or narrow viewport.

### Firebase (remote sync + offline cache)

Full setup: [docs/FIREBASE.md](docs/FIREBASE.md)

```bash
cp .env.example .env.local   # add Firebase web config
npm run firebase:deploy-rules
npm run firebase:seed        # requires scripts/serviceAccountKey.json
npm run dev
```

Without `.env.local`, the app falls back to bundled topics and localStorage.

## Native mobile (Capacitor)

The web app is wrapped with [Capacitor](https://capacitorjs.com/) for iOS and Android.

### Prerequisites

- **iOS:** macOS with [Xcode](https://developer.apple.com/xcode/) installed
- **Android:** [Android Studio](https://developer.android.com/studio) with SDK & emulator or device

### Build & open native projects

```bash
npm install
npm run cap:ios       # build + sync + open Xcode
npm run cap:android   # build + sync + open Android Studio
```

After changing web code, re-sync before running on device:

```bash
npm run cap:sync
```

Then run from Xcode (iOS) or Android Studio (Android) on a simulator or physical device.

## Google Play Store

Full guide: [docs/PLAY_STORE.md](docs/PLAY_STORE.md)

Quick path to a release bundle:

```bash
# 1. Generate icons, splash, and Play Console graphics
npm run assets:android

# 2. Create signing keystore (one time)
./scripts/create-release-keystore.sh
cp android/keystore.properties.example android/keystore.properties
# Edit keystore.properties with your passwords

# 3. Build signed .aab for Play Console
npm run android:release
```

Store listing copy and data safety answers are in `play-store/`. Host `public/privacy.html` and use that URL in Play Console.

## Keyboard shortcuts (web)

| Key | Action |
|-----|--------|
| `→` | More detail on current topic |
| `←` | Back one detail level |
| `↓` | Next topic |
| `↑` | Previous topic |

## Stack

- React + TypeScript + Vite
- Tailwind CSS v4
- Framer Motion (swipe & transitions)
- Capacitor (iOS & Android native shell)
- Firebase Firestore + Anonymous Auth (offline persistence)

## Features

- Feed with swipe-to-deepen cards (3 depth layers)
- Saved tab — bookmark topics, open back in feed, remove saves
- Firebase sync with offline cache — fast loads, syncs when online
- 21 topics across 9 interest buckets (including AI)
- Safe-area support for notched phones
- First-launch onboarding

## Next steps

- Google / Apple sign-in (link anonymous accounts)
- Spaced repetition based on depth reached
- Category filters & personalized feed
- AI-generated or community content
- Quiz mode after deep dive
