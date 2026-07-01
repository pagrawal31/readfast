# Firebase setup

Readfast uses **Firestore** as the remote source of truth with **offline persistence** enabled. Topic content, saved bookmarks, and reading progress sync when online and read from local cache when offline.

## Architecture

```
Firestore (remote)
├── topics/{topicId}              ← content (summary, explain, deep dive)
└── users/{uid}/
    ├── saved/{topicId}           ← bookmarks
    └── progress/{topicId}        ← max depth reached

Local (device)
└── Firestore offline cache       ← automatic via persistentLocalCache
    + localStorage for onboarding flag only
```

## 1. Create a Firebase project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a project (e.g. `readfast-app`)
3. **Build → Firestore Database → Create database** (production mode)
4. **Build → Authentication → Get started**
   - Enable **Anonymous**
   - Enable **Google** (add support email; for Android add SHA-1 from your keystore — see below)

## 2. Register a web app

1. Project settings → **Add app** → Web
2. Copy the `firebaseConfig` values into `.env.local`:

```bash
cp .env.example .env.local
# Fill in all VITE_FIREBASE_* values
```

## 3. Deploy security rules and indexes

Install Firebase CLI is bundled as a dev dependency — no global install needed.

```bash
firebase login
firebase use --add   # select your project
npm run firebase:deploy-rules
```

Or install globally if you prefer: `npm install -g firebase-tools`

Rules are in `firestore.rules`:
- `topics` — read-only for published content
- `users/{uid}/saved`, `progress`, and `profile` — read/write for authenticated user only

## 4. Google Sign-In (optional for users)

Users can browse without signing in (anonymous auth). Google sign-in is **optional** and upgrades the anonymous session so saves and progress stay on the same account.

1. Firebase Console → **Authentication → Sign-in method → Google → Enable**
2. Add authorized domains if needed (`localhost` for dev)
3. **Android:** Project settings → Your Android app → add **SHA-1** fingerprint (debug + release). Without this, Google sign-in fails on the Play Store build.

When a user signs in with Google, the app **links** their anonymous account (same UID, same saves). Signing out creates a fresh anonymous session.

### Search analytics

Search queries are logged to help prioritize new topics:

- **`searchQueries/{slug}`** — aggregated counts per normalized query (`count`, `zeroResultCount`, `lastResultCount`)
- **`searchEvents`** — individual search events (query, result count, optional selected topic)

Sort `searchQueries` by `zeroResultCount` desc in Firebase Console to find content gaps. Deploy rules after adding search: `npm run firebase:deploy-rules`.

## 5. Seed topic content

1. Firebase Console → Project settings → **Service accounts**
2. **Generate new private key** → save as `scripts/serviceAccountKey.json` (gitignored)
3. Run:

```bash
npm run firebase:seed
```

This uploads all topics from `src/data/topics.ts` to Firestore.

## 6. Run the app

```bash
npm run dev
```

The app signs in anonymously on launch, subscribes to topics with cache-first reads, and syncs saves/progress to Firestore.

### Without Firebase (local fallback)

If `.env.local` is missing, the app falls back to bundled topics and localStorage for saves — useful for offline development.

## Offline behavior

- Firestore **persistent local cache** serves topics instantly on repeat visits
- Saves and progress writes queue offline and sync when connectivity returns
- A banner shows when content is loaded from cache or device is offline

## Updating content

Edit topics in Firestore Console or re-run `npm run firebase:seed` (overwrites by doc ID). Users get updates on next sync without an app store release.

## Play Store notes

- App requires **INTERNET** permission (restored in Android manifest)
- Update privacy policy and Data safety form — see `play-store/DATA_SAFETY.md`
- Enable **Anonymous** and **Google** auth in Firebase before release

## Troubleshooting

| Issue | Fix |
|-------|-----|
| `Missing or insufficient permissions` | Deploy rules: `npm run firebase:deploy-rules` |
| `The query requires an index` | Deploy indexes: `npm run firebase:deploy-rules` |
| Empty feed with Firebase configured | Run `npm run firebase:seed` |
| Auth errors | Enable Anonymous sign-in in Firebase Console |
| Google sign-in fails on Android | Add SHA-1 to Firebase Android app; enable Google provider |
