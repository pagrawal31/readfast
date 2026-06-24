#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
KEYSTORE="${ROOT}/android/release/readfast-release.keystore"
KEYSTORE_DIR="$(dirname "$KEYSTORE")"

if [[ -f "$KEYSTORE" ]]; then
  echo "Keystore already exists at $KEYSTORE"
  echo "Delete it first if you want to create a new one."
  exit 1
fi

mkdir -p "$KEYSTORE_DIR"

echo "Creating release keystore..."
echo "You will be prompted for passwords and certificate details."
echo "Keep these credentials safe — you need them for every Play Store update."
echo

keytool -genkeypair \
  -v \
  -keystore "$KEYSTORE" \
  -alias readfast \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000 \
  -storetype PKCS12

echo
echo "Keystore created: $KEYSTORE"
echo "Next:"
echo "  1. Copy android/keystore.properties.example to android/keystore.properties"
echo "  2. Fill in your passwords"
echo "  3. Run: npm run android:release"
