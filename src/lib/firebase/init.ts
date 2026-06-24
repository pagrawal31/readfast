import { initializeApp, type FirebaseApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  type Firestore,
} from 'firebase/firestore'
import { getFirebaseConfig, isFirebaseConfigured } from './config'

let app: FirebaseApp | null = null
let auth: Auth | null = null
let db: Firestore | null = null

export function initFirebase(): { auth: Auth; db: Firestore } {
  if (!isFirebaseConfigured()) {
    throw new Error('Firebase is not configured. Add credentials to .env.local')
  }

  if (app && auth && db) {
    return { auth, db }
  }

  app = initializeApp(getFirebaseConfig())
  auth = getAuth(app)
  db = initializeFirestore(app, {
    localCache: persistentLocalCache({
      tabManager: persistentMultipleTabManager(),
    }),
  })

  return { auth, db }
}

export function getFirebaseAuth(): Auth {
  if (!auth) throw new Error('Firebase not initialized')
  return auth
}

export function getFirestoreDb(): Firestore {
  if (!db) throw new Error('Firebase not initialized')
  return db
}
