import { useEffect, useState } from 'react'
import { collection, onSnapshot, orderBy, query, where } from 'firebase/firestore'
import { buckets as fallbackBuckets } from '../data/buckets'
import { useFirebase } from '../context/FirebaseProvider'
import { bucketFromFirestore } from '../lib/firebase/buckets'
import { getFirestoreDb } from '../lib/firebase/init'
import type { Bucket } from '../types/bucket'

export function useBuckets() {
  const { usingFirebase, ready } = useFirebase()
  const [buckets, setBuckets] = useState<Bucket[]>(fallbackBuckets)
  const [loading, setLoading] = useState(usingFirebase)

  useEffect(() => {
    if (!usingFirebase) {
      setBuckets(fallbackBuckets)
      setLoading(false)
      return
    }

    if (!ready) return

    const db = getFirestoreDb()
    const bucketsQuery = query(
      collection(db, 'buckets'),
      where('published', '==', true),
      orderBy('order', 'asc'),
    )

    const unsubscribe = onSnapshot(
      bucketsQuery,
      (snapshot) => {
        const next = snapshot.docs
          .map(bucketFromFirestore)
          .filter((bucket): bucket is Bucket => bucket !== null)

        if (next.length > 0) {
          setBuckets(next)
        }
        setLoading(false)
      },
      () => {
        setBuckets(fallbackBuckets)
        setLoading(false)
      },
    )

    return unsubscribe
  }, [usingFirebase, ready])

  return { buckets, loading }
}
