import { useEffect, useState } from 'react'
import {
  collection,
  onSnapshot,
  orderBy,
  query,
  where,
} from 'firebase/firestore'
import { topics as fallbackTopics } from '../data/topics'
import { useFirebase } from '../context/FirebaseProvider'
import { getFirestoreDb } from '../lib/firebase/init'
import { topicFromFirestore } from '../lib/firebase/topics'
import { mergeTopics } from '../lib/topicsMerge'
import type { Topic } from '../types/topic'

export type SyncStatus = 'local' | 'syncing' | 'synced' | 'offline'

interface TopicsFeedState {
  topics: Topic[]
  loading: boolean
  error: string | null
  syncStatus: SyncStatus
}

export function useTopicsFeed(): TopicsFeedState {
  const { usingFirebase, ready } = useFirebase()
  const [topics, setTopics] = useState<Topic[]>(fallbackTopics)
  const [loading, setLoading] = useState(usingFirebase)
  const [error, setError] = useState<string | null>(null)
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(usingFirebase ? 'syncing' : 'local')

  useEffect(() => {
    if (!usingFirebase) {
      setTopics(fallbackTopics)
      setLoading(false)
      setSyncStatus('local')
      return
    }

    if (!ready) return

    const db = getFirestoreDb()
    const topicsQuery = query(
      collection(db, 'topics'),
      where('published', '==', true),
      orderBy('order', 'asc'),
    )

    const unsubscribe = onSnapshot(
      topicsQuery,
      { includeMetadataChanges: true },
      (snapshot) => {
        const remote = snapshot.docs
          .map(topicFromFirestore)
          .filter((topic): topic is Topic => topic !== null)

        if (remote.length > 0) {
          setTopics(mergeTopics(remote, fallbackTopics))
        } else if (snapshot.metadata.fromCache) {
          setTopics(fallbackTopics)
        }

        setLoading(false)
        setError(null)

        if (!navigator.onLine) {
          setSyncStatus('offline')
        } else if (snapshot.metadata.fromCache && snapshot.metadata.hasPendingWrites) {
          setSyncStatus('syncing')
        } else if (snapshot.metadata.fromCache) {
          setSyncStatus('syncing')
        } else {
          setSyncStatus('synced')
        }
      },
      (err) => {
        setTopics(fallbackTopics)
        setLoading(false)
        setError(err.message)
        setSyncStatus('offline')
      },
    )

    return unsubscribe
  }, [usingFirebase, ready])

  return { topics, loading, error, syncStatus }
}
