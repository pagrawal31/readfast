import { initializeApp, cert, getApps } from 'firebase-admin/app'
import { getFirestore, Timestamp } from 'firebase-admin/firestore'
import { readFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { buckets } from '../src/data/buckets'
import { topics } from '../src/data/topics'
import { bucketToFirestore } from '../src/lib/firebase/buckets'
import { topicToFirestore } from '../src/lib/firebase/topics'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')

function loadServiceAccount() {
  const explicitPath = process.env.GOOGLE_APPLICATION_CREDENTIALS
  const defaultPath = join(root, 'scripts/serviceAccountKey.json')

  const path = explicitPath ?? defaultPath
  if (!existsSync(path)) {
    console.error(`Service account key not found at: ${path}`)
    console.error('Download from Firebase Console → Project settings → Service accounts')
    console.error('Save as scripts/serviceAccountKey.json or set GOOGLE_APPLICATION_CREDENTIALS')
    process.exit(1)
  }

  return JSON.parse(readFileSync(path, 'utf8'))
}

if (getApps().length === 0) {
  initializeApp({ credential: cert(loadServiceAccount()) })
}

const db = getFirestore()

console.log(`Seeding ${buckets.length} buckets…\n`)

for (const bucket of buckets) {
  await db
    .collection('buckets')
    .doc(bucket.id)
    .set({
      ...bucketToFirestore(bucket),
      updatedAt: Timestamp.now(),
    })
  console.log(`  ✓ bucket ${bucket.id}`)
}

console.log(`\nSeeding ${topics.length} topics…\n`)

for (let i = 0; i < topics.length; i++) {
  const topic = topics[i]
  await db
    .collection('topics')
    .doc(topic.id)
    .set({
      ...topicToFirestore(topic, i),
      updatedAt: Timestamp.now(),
    })
  console.log(`  ✓ topic ${topic.id} (${topic.bucketId})`)
}

console.log('\nDone. Deploy rules with: npm run firebase:deploy-rules')
