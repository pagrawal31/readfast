#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "Building web assets..."
npm run build

echo "Syncing Capacitor..."
npx cap sync android

echo "Building signed release AAB..."
cd android
./gradlew bundleRelease

AAB="app/build/outputs/bundle/release/app-release.aab"
if [[ -f "$AAB" ]]; then
  echo
  echo "Release bundle ready:"
  echo "  android/$AAB"
  echo
  echo "Upload this file to Google Play Console → Production → Create new release"
else
  echo "Build finished but AAB not found. Check Gradle output above."
  exit 1
fi
