import { useCallback, useEffect, useState } from 'react'
import { doc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore'
import { useFirebase } from '../context/FirebaseProvider'
import { getFirestoreDb } from '../lib/firebase/init'
import {
  loadLocalInterests,
  persistLocalInterests,
  type LocalInterests,
} from '../lib/storage'

const PREFERENCES_DOC_ID = 'main'

export function useUserPreferences() {
  const { usingFirebase, uid, ready } = useFirebase()
  const [bucketIds, setBucketIds] = useState<string[]>(() =>
    usingFirebase ? [] : loadLocalInterests().bucketIds,
  )
  const [chosen, setChosen] = useState(() =>
    usingFirebase ? false : loadLocalInterests().chosen,
  )
  const [prefsReady, setPrefsReady] = useState(!usingFirebase)

  useEffect(() => {
    if (!usingFirebase) {
      const local = loadLocalInterests()
      setBucketIds(local.bucketIds)
      setChosen(local.chosen)
      setPrefsReady(true)
      return
    }

    if (!ready || !uid) return

    const ref = doc(getFirestoreDb(), 'users', uid, 'preferences', PREFERENCES_DOC_ID)

    const unsubscribe = onSnapshot(
      ref,
      (snapshot) => {
        if (!snapshot.exists()) {
          setBucketIds([])
          setChosen(false)
        } else {
          const data = snapshot.data()
          const ids = Array.isArray(data.bucketIds)
            ? data.bucketIds.filter((id): id is string => typeof id === 'string')
            : []
          setBucketIds(ids)
          setChosen(Boolean(data.chosen) && ids.length > 0)
        }
        setPrefsReady(true)
      },
      () => setPrefsReady(true),
    )

    return unsubscribe
  }, [usingFirebase, ready, uid])

  const savePreferences = useCallback(
    async (nextBucketIds: string[]) => {
      const unique = [...new Set(nextBucketIds)]
      if (unique.length === 0) return

      const next: LocalInterests = { bucketIds: unique, chosen: true }
      setBucketIds(unique)
      setChosen(true)

      if (usingFirebase && uid) {
        await setDoc(doc(getFirestoreDb(), 'users', uid, 'preferences', PREFERENCES_DOC_ID), {
          bucketIds: unique,
          chosen: true,
          updatedAt: serverTimestamp(),
        })
      } else {
        persistLocalInterests(next)
      }
    },
    [usingFirebase, uid],
  )

  const needsInterestSelection = prefsReady && !chosen

  return {
    bucketIds,
    chosen,
    prefsReady,
    needsInterestSelection,
    savePreferences,
  }
}
