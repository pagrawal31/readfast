# Play Store release guide

Step-by-step guide to publish Readfast on Google Play.

## Prerequisites

- [Google Play Developer account](https://play.google.com/console/signup) ($25 one-time fee)
- Android Studio installed
- JDK 17+ installed
- Privacy policy URL (host `public/privacy.html`)

## 1. Generate store assets

```bash
npm run assets:store      # PNGs for Play Console + Capacitor source files
npm run assets:android    # Apply icons/splash to android/ project
```

Generated files:

- `play-store/hi-res-icon.png` — upload as app icon
- `play-store/feature-graphic.png` — upload as feature graphic
- `assets/icon-only.png` / `assets/splash-dark.png` — source for native project

## 2. Create a release keystore (one time)

```bash
./scripts/create-release-keystore.sh
```

This creates `android/release/readfast-release.keystore`.

**Back up this file and its passwords securely.** You cannot update the app on Play Store without them.

## 3. Configure signing

```bash
cp android/keystore.properties.example android/keystore.properties
```

Edit `android/keystore.properties` with your passwords.

## 4. Build the release AAB

Google Play requires an **Android App Bundle** (`.aab`), not an APK.

```bash
npm run android:release
```

Output: `android/app/build/outputs/bundle/release/app-release.aab`

## 5. Create the app in Play Console

1. Go to [Google Play Console](https://play.google.com/console)
2. **Create app** → name: Readfast, default language, app/game: App, free
3. Complete **Dashboard** setup tasks:

### Store listing

Copy text from `play-store/LISTING.md`. Upload:

- Hi-res icon (`play-store/hi-res-icon.png`)
- Feature graphic (`play-store/feature-graphic.png`)
- At least 2 phone screenshots

### App content

| Section | Action |
|---------|--------|
| Privacy policy | URL to hosted `privacy.html` |
| Ads | No ads |
| Content rating | Start questionnaire → likely Everyone |
| Target audience | Set age groups |
| Data safety | Use answers from `play-store/DATA_SAFETY.md` |
| Government apps | No |
| Financial features | No |
| Health | No |

### Release

1. **Production → Create new release**
2. Upload `app-release.aab`
3. Add release notes from `play-store/LISTING.md`
4. Review and roll out

## 6. Internal testing (recommended first)

Before production:

1. Create an **Internal testing** track
2. Upload the same AAB
3. Add tester emails
4. Install via Play Store test link and verify on a real device

## Version updates

For each new release:

1. Bump `versionCode` (integer, must increase) in `android/app/build.gradle`
2. Bump `versionName` (e.g. `1.0.1`) in the same file
3. Rebuild: `npm run android:release`
4. Upload new AAB to Play Console

## Troubleshooting

### "Unable to locate Java Runtime"

Install JDK 17+ and set `JAVA_HOME`.

### Gradle sync fails in Android Studio

Open the `android/` folder (not project root) in Android Studio and sync Gradle.

### Unsigned release build

Ensure `android/keystore.properties` exists and paths in `storeFile` are correct relative to the `android/` directory.

### Play Console rejects target API level

Readfast targets API 36 via Capacitor defaults. Rebuild with latest Android Studio if Google raises minimum requirements.

## Checklist before submit

- [ ] Tested on physical Android device
- [ ] Saved tab works (bookmarks persist after restart)
- [ ] Swipe-to-deepen works on touch device
- [ ] App works in airplane mode (offline)
- [ ] Privacy policy URL is live
- [ ] Store listing text and graphics uploaded
- [ ] Data safety form completed
- [ ] Content rating received
- [ ] Release AAB signed with production keystore
