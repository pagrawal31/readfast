import { Capacitor } from '@capacitor/core'
import {
  collection,
  doc,
  increment,
  serverTimestamp,
  setDoc,
  writeBatch,
} from 'firebase/firestore'
import { getFirestoreDb } from './firebase/init'
import { querySlug } from './searchTopics'
import { loadPendingSearchLogs, persistPendingSearchLogs } from './storage'

export interface SearchLogPayload {
  query: string
  resultCount: number
  selectedTopicId?: string
}

function canLog(query: string): boolean {
  return query.trim().length >= 2
}

async function writeSearchLog(payload: SearchLogPayload, uid: string | null): Promise<void> {
  const query = payload.query.trim()
  if (!canLog(query)) return

  const slug = querySlug(query)
  if (!slug) return

  const db = getFirestoreDb()
  const ref = doc(db, 'searchQueries', slug)

  await setDoc(
    ref,
    {
      query,
      normalizedQuery: slug,
      count: increment(1),
      zeroResultCount: increment(payload.resultCount === 0 ? 1 : 0),
      lastResultCount: payload.resultCount,
      lastSearchedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  )

  const eventRef = doc(collection(db, 'searchEvents'))
  await setDoc(eventRef, {
    query,
    normalizedQuery: slug,
    resultCount: payload.resultCount,
    selectedTopicId: payload.selectedTopicId ?? null,
    uid: uid ?? null,
    platform: Capacitor.getPlatform(),
    createdAt: serverTimestamp(),
  })
}

async function flushPendingLogs(uid: string | null): Promise<void> {
  const pending = loadPendingSearchLogs()
  if (pending.length === 0) return

  const db = getFirestoreDb()
  const batch = writeBatch(db)

  for (const payload of pending) {
    const query = payload.query.trim()
    if (!canLog(query)) continue

    const slug = querySlug(query)
    if (!slug) continue

    batch.set(
      doc(db, 'searchQueries', slug),
      {
        query,
        normalizedQuery: slug,
        count: increment(1),
        zeroResultCount: increment(payload.resultCount === 0 ? 1 : 0),
        lastResultCount: payload.resultCount,
        lastSearchedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    )

    batch.set(doc(collection(db, 'searchEvents')), {
      query,
      normalizedQuery: slug,
      resultCount: payload.resultCount,
      selectedTopicId: payload.selectedTopicId ?? null,
      uid: uid ?? null,
      platform: Capacitor.getPlatform(),
      createdAt: serverTimestamp(),
      queuedOffline: true,
    })
  }

  await batch.commit()
  persistPendingSearchLogs([])
}

export async function logSearchQuery(
  payload: SearchLogPayload,
  options: { usingFirebase: boolean; uid: string | null },
): Promise<void> {
  if (!canLog(payload.query)) return

  if (!options.usingFirebase) {
    const pending = loadPendingSearchLogs()
    pending.push(payload)
    persistPendingSearchLogs(pending.slice(-50))
    return
  }

  try {
    await flushPendingLogs(options.uid)
    await writeSearchLog(payload, options.uid)
  } catch {
    const pending = loadPendingSearchLogs()
    pending.push(payload)
    persistPendingSearchLogs(pending.slice(-50))
  }
}
