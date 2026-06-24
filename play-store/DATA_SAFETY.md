# Play Store data safety form

Use these answers when completing **App content → Data safety** in Google Play Console for Readfast v1.0.0+ (with Firebase).

## Does your app collect or share any of the required user data types?

**Yes** — limited data is collected to sync saves and reading progress.

## Is all of the user data collected by your app encrypted in transit?

**Yes** — Firebase uses HTTPS/TLS.

## Do you provide a way for users to request that their data is deleted?

**Yes** — users can:
- Remove individual saved topics in the app
- Clear all app data via Android Settings → Apps → Readfast → Storage → Clear data
- Contact support@readfast.app to request deletion of Firebase data tied to their anonymous account

## Data types collected

| Data type | Collected | Shared | Purpose | Required |
|-----------|-----------|--------|---------|----------|
| User IDs | Yes | No | Anonymous Firebase Auth ID to sync saves/progress | Yes |
| App activity | Yes | No | Saved topics, reading depth reached | No (core feature) |
| Other user-generated content | No | No | — | — |
| Personal info (name, email) | No | No | — | — |
| Location | No | No | — | — |
| Financial info | No | No | — | — |

### Details

**User IDs**
- Anonymous Firebase Authentication UID
- Not linked to name or email in v1.0.0
- Used only to store per-user saves and progress

**App activity**
- Bookmarked topic IDs
- Maximum detail level reached per topic
- Stored in Firebase Firestore under `users/{uid}/`

## Data NOT collected

- Analytics (Firebase Analytics not used)
- Crash reporting SDKs
- Advertising SDKs
- Location
- Contacts, photos, files
- Payment information

## Security practices

- **Encrypted in transit:** Yes (Firebase HTTPS)
- **Encrypted at rest:** Handled by Google Cloud / Firebase
- **Users can request deletion:** Yes

## Privacy policy

Required. Host `public/privacy.html` and enter the URL in Play Console.

## Permissions

- `INTERNET` — sync with Firebase
- `ACCESS_NETWORK_STATE` — detect online/offline for cache behavior

## Third-party sharing

**No** — data is not shared with third parties beyond Google Firebase as the infrastructure provider (data processor).

## Families policy

Readfast targets general IT learners; not primarily child-directed. Set target age accordingly in Play Console.

## Government apps / Financial features / Health

All **No** for v1.0.0.
