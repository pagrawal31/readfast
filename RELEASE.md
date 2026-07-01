# Readfast — Release notes

Use this file for **Play Store release notes**, **internal changelog**, and **version history**.

---

## How to update this file

When you ship a change:

1. **Bump the version** in `package.json` and `src/lib/appConfig.ts` (`APP_VERSION`).
2. **Add a new section** at the top of [Release history](#release-history) (newest first).
3. Use this template:

```markdown
## vX.Y.Z — YYYY-MM-DD

**Play Store short notes** (max ~500 chars, plain text for “What’s new”):

- Bullet users care about
- Another user-facing change

### Added
- …

### Changed
- …

### Fixed
- …

### Content
- … (topic counts, new buckets, etc.)

### Backend / Firebase
- … (rules, collections, seed — if applicable)
```

4. **Rebuild & sync** before a store upload: `npm run cap:sync` then `npm run android:release`.
5. Copy the **Play Store short notes** bullets into Google Play Console → Release → Release notes.

---

## Current version

| Field | Value |
|-------|--------|
| **Version** | 1.1.0 |
| **App ID** | `com.readfast.app` |
| **Platform** | Android (Capacitor), Web; iOS project present |
| **Topics (bundled)** | 474 across 10 buckets |

---

## Release history

### v1.1.0 — 2026-06-13

**Play Store short notes:**

- 474 topics — System Design expanded to 296 (ByteByteGo catalog + interview depth)
- New AI Basics bucket (12 topics) for beginners — Google Search vs AI, first chat, safety
- Search & Liked tabs, content feedback, feed ranking by likes, optional Google sign-in
- Flag AI content for improvement; share topics; works offline with Firebase cache

#### Added

- **Search tab** — Client-side search with recent queries, optional search-all-buckets, Firestore analytics
- **Liked tab** — Review liked topics, open in feed, unlike, badge count
- **Content feedback** — Flag content for improvement (helpful / needs work, issue type, comment)
- **AI Basics bucket** — 12 plain-English topics for non-technical users
- **System Design catalog** — 293 topics from [ByteByteGo system-design-101](https://github.com/ByteByteGoHq/system-design-101) with Readfast overview/explain + linked diagrams
- **Formatted reading** — Paragraph breaks and typography for overview/explain layers
- **Feed ranking** — Liked buckets and tags boost related topics in feed
- **Share topic** — Native share with excerpt and Play Store link
- **Optional Google sign-in** — Account sheet, profile sync, anonymous fallback
- **Topic generator** — `npm run topics:system-design` to regenerate SD topics from ByteByteGo clone

#### Content

- **474 topics** total across **10 buckets**:
  - AI Basics: **12**
  - AI / LLM: **100**
  - System Design: **296** (3 core + 293 ByteByteGo-inspired)
  - DSA: **54**
  - Other: **12** (JavaScript, Databases, Networking, APIs, Security, Dev Tools)
- DSA and AI topic libraries expanded with formatted ~400-word explain layers

#### Backend / Firebase

- Firestore rules for `contentFeedback`, `topicFeedbackSummary`, `searchQueries`, `searchEvents`
- Bundled topic merge when remote Firestore is stale
- Likes collection and sync

---

### v1.0.0 — 2026-06-13

**Play Store short notes:**

- Skim IT prep topics in a swipeable feed — overview, explain, and curated links
- 181 topics: AI Basics (12), AI (100), DSA (54), System Design, JavaScript, Databases, and more
- Pick your interests, save & like topics, search with smart ranking
- Optional Google sign-in to sync saves and progress
- Flag AI-generated content for improvement with issue type and comments
- Works offline with Firebase cache; share topics with friends

#### Core experience

- **Three-layer cards** — Overview (~200 words) → Explain (~400 words, formatted paragraphs) → Deep dive (curated YouTube, article, docs links)
- **Swipe navigation** — Swipe right to go deeper; swipe left to go back; arrow buttons and keyboard shortcuts on web
- **Feed** — Topics filtered by selected interest buckets; personalized order from likes
- **Onboarding** — First-launch guide for swipe, save, like, share, and interests

#### Content

- **10 interest buckets** — AI Basics, AI, System Design, DSA, JavaScript, Databases, Networking, APIs, Security, Dev Tools
- **181 topics** total:
  - AI Basics: **12** (plain-English path for beginners — search vs AI, first chat, safety, first week plan)
  - AI / LLM: **100** (transformers, RAG, agents, fine-tuning, vector DBs, MLOps, safety, etc.)
  - DSA: **54** (two pointers, graphs, DP, sorting, trees, and more)
  - Other categories: **15** (system design, JS, databases, networking, APIs, security, dev tools)
- **Formatted reading** — Overview and explain use paragraph breaks, typography, and spacing for easier skimming

#### Personalization & engagement

- **Interest picker** — Choose buckets on first launch; edit anytime from menu
- **Saved tab** — Bookmark topics; open in feed; track last depth explored
- **Like** — Double-tap card or heart button; likes sync to Firebase / localStorage
- **Liked tab** — Review liked topics; open in feed; unlike; badge count on tab
- **Feed ranking** — Topics in liked buckets/tags surface higher in feed
- **Share topic** — Share title + overview excerpt + Play Store link (native share on Android)
- **Content feedback** — Flag any topic layer for improvement: helpful / needs work, issue type dropdown, optional comment; stored in Firestore for review

#### Search

- **Search tab** — Instant search by title, tags, category, and overview
- **Recent searches** — Stored locally on device
- **Search all buckets** — Optional toggle to search outside selected interests
- **Search analytics** — Queries logged to Firestore (`searchQueries`, `searchEvents`) including zero-result searches for content planning

#### Account & menu

- **Collapsible top bar** — Hide/show; tap top strip to reveal
- **Menu** — Interests, optional Google sign-in, share app, feedback, rate app, privacy policy
- **Optional Google sign-in** — Links anonymous session; syncs profile; sign-out returns to anonymous
- **Anonymous auth by default** — Full feed without signing in

#### Firebase & offline

- **Firestore** — Topics, buckets, saves, progress, likes, preferences, search analytics, content feedback
- **Offline persistence** — Firestore local cache; bundled topics merged when remote is stale
- **Seed script** — `npm run firebase:seed` uploads topics from source files
- **Security rules** — Read-only published content; user-scoped saves, likes, progress, preferences; write-only content feedback and search analytics

#### Android / Play Store prep

- **Capacitor Android** project with icons, splash, and `google-services.json`
- **Store assets** — `npm run assets:store` → hi-res icon & feature graphic
- **Release build** — `npm run android:release` (signed AAB)
- **Docs** — `docs/PLAY_STORE.md`, `docs/FIREBASE.md`, `play-store/LISTING.md`, `play-store/DATA_SAFETY.md`
- **Privacy policy** — `public/privacy.html`

#### Technical stack

- React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion
- Capacitor 8 (Android, iOS shell)
- Firebase (Auth, Firestore offline cache)
- `@capacitor/share` for native sharing

---

## Upcoming (not in v1.0.0)

Track planned work here or remove items when shipped:

- [ ] Push notifications (daily topic, streaks)
- [ ] Topic deep links from shared URLs
- [ ] Quiz / check-yourself mode
- [ ] Learning paths (ordered topic sequences)
- [ ] iOS App Store release
- [ ] Admin CMS for topics without app redeploy

---

## Version ↔ Git tags (optional)

| Version | Tag | Notes |
|---------|-----|--------|
| 1.1.0 | `v1.1.0` | Search, Liked tab, AI Basics, 296 System Design topics, content feedback |
| 1.0.0 | `v1.0.0` | Initial Play Store candidate |

When tagging: `git tag -a v1.0.0 -m "Readfast 1.0.0"`
