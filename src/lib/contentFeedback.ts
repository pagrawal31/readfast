import { Capacitor } from '@capacitor/core'
import {
  collection,
  doc,
  increment,
  serverTimestamp,
  setDoc,
  writeBatch,
} from 'firebase/firestore'
import type { ContentFeedbackPayload } from '../types/contentFeedback'
import { getFirestoreDb } from './firebase/init'
import {
  loadPendingContentFeedback,
  persistPendingContentFeedback,
  type PendingContentFeedback,
} from './storage'

async function writeFeedback(payload: ContentFeedbackPayload, uid: string | null): Promise<void> {
  const db = getFirestoreDb()
  const comment = payload.comment.trim().slice(0, 500)

  await setDoc(doc(collection(db, 'contentFeedback')), {
    topicId: payload.topicId,
    topicTitle: payload.topicTitle,
    bucketId: payload.bucketId,
    category: payload.category,
    depth: payload.depth,
    issueType: payload.issueType,
    helpful: payload.helpful,
    comment: comment || null,
    uid,
    platform: Capacitor.getPlatform(),
    createdAt: serverTimestamp(),
  })

  await setDoc(
    doc(db, 'topicFeedbackSummary', payload.topicId),
    {
      topicId: payload.topicId,
      topicTitle: payload.topicTitle,
      bucketId: payload.bucketId,
      category: payload.category,
      reportCount: increment(1),
      lastIssueType: payload.issueType,
      lastHelpful: payload.helpful,
      lastReportedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  )
}

async function flushPending(uid: string | null): Promise<void> {
  const pending = loadPendingContentFeedback()
  if (pending.length === 0) return

  const db = getFirestoreDb()
  const batch = writeBatch(db)

  for (const item of pending) {
    const comment = item.comment.trim().slice(0, 500)
    batch.set(doc(collection(db, 'contentFeedback')), {
      topicId: item.topicId,
      topicTitle: item.topicTitle,
      bucketId: item.bucketId,
      category: item.category,
      depth: item.depth,
      issueType: item.issueType,
      helpful: item.helpful,
      comment: comment || null,
      uid,
      platform: Capacitor.getPlatform(),
      createdAt: serverTimestamp(),
      queuedOffline: true,
    })

    batch.set(
      doc(db, 'topicFeedbackSummary', item.topicId),
      {
        topicId: item.topicId,
        topicTitle: item.topicTitle,
        bucketId: item.bucketId,
        category: item.category,
        reportCount: increment(1),
        lastIssueType: item.issueType,
        lastHelpful: item.helpful,
        lastReportedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    )
  }

  await batch.commit()
  persistPendingContentFeedback([])
}

export async function submitContentFeedback(
  payload: ContentFeedbackPayload,
  options: { usingFirebase: boolean; uid: string | null },
): Promise<void> {
  if (!options.usingFirebase) {
    const pending = loadPendingContentFeedback()
    pending.push(payload as PendingContentFeedback)
    persistPendingContentFeedback(pending.slice(-30))
    return
  }

  try {
    await flushPending(options.uid)
    await writeFeedback(payload, options.uid)
  } catch {
    const pending = loadPendingContentFeedback()
    pending.push(payload as PendingContentFeedback)
    persistPendingContentFeedback(pending.slice(-30))
    throw new Error('Could not send feedback. It will retry when you are back online.')
  }
}
