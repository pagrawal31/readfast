import { useCallback, useEffect, useState } from 'react'
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  writeBatch,
} from 'firebase/firestore'
import { useFirebase } from '../context/FirebaseProvider'
import { getFirestoreDb } from '../lib/firebase/init'
import {
  loadLikedIds,
  loadSavedIds,
  LIKES_MIGRATED_KEY,
  LIKES_KEY,
  MIGRATED_KEY,
  persistLikedIds,
  persistSavedIds,
  SAVED_KEY,
} from '../lib/storage'
import type { DepthLevel, Topic } from '../types/topic'

export function useUserData() {
  const { usingFirebase, uid, ready } = useFirebase()
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    usingFirebase ? [] : loadSavedIds(),
  )
  const [likedIds, setLikedIds] = useState<string[]>(() =>
    usingFirebase ? [] : loadLikedIds(),
  )
  const [maxDepths, setMaxDepths] = useState<Record<string, DepthLevel>>({})
  const [userReady, setUserReady] = useState(!usingFirebase)

  useEffect(() => {
    if (!usingFirebase || !ready || !uid) return

    const userId = uid
    let cancelled = false

    async function migrateLocalSaves() {
      if (localStorage.getItem(MIGRATED_KEY)) return

      const localIds = loadSavedIds()
      if (localIds.length === 0) {
        localStorage.setItem(MIGRATED_KEY, '1')
        return
      }

      const db = getFirestoreDb()
      const batch = writeBatch(db)
      for (const topicId of localIds) {
        batch.set(doc(db, 'users', userId, 'saved', topicId), {
          savedAt: serverTimestamp(),
        })
      }
      await batch.commit()
      localStorage.removeItem(SAVED_KEY)
      localStorage.setItem(MIGRATED_KEY, '1')
    }

    migrateLocalSaves().catch(() => {
      // Migration is best-effort; Firestore listeners still work.
    })

    async function migrateLocalLikes() {
      if (localStorage.getItem(LIKES_MIGRATED_KEY)) return

      const localIds = loadLikedIds()
      if (localIds.length === 0) {
        localStorage.setItem(LIKES_MIGRATED_KEY, '1')
        return
      }

      const db = getFirestoreDb()
      const batch = writeBatch(db)
      for (const topicId of localIds) {
        batch.set(doc(db, 'users', userId, 'likes', topicId), {
          likedAt: serverTimestamp(),
        })
      }
      await batch.commit()
      localStorage.removeItem(LIKES_KEY)
      localStorage.setItem(LIKES_MIGRATED_KEY, '1')
    }

    migrateLocalLikes().catch(() => {
      // Migration is best-effort.
    })

    const db = getFirestoreDb()

    const unsubscribeSaved = onSnapshot(
      collection(db, 'users', userId, 'saved'),
      (snapshot) => {
        if (cancelled) return
        setSavedIds(snapshot.docs.map((item) => item.id))
        setUserReady(true)
      },
      () => setUserReady(true),
    )

    const unsubscribeProgress = onSnapshot(
      collection(db, 'users', userId, 'progress'),
      (snapshot) => {
        if (cancelled) return
        const next: Record<string, DepthLevel> = {}
        for (const item of snapshot.docs) {
          const maxDepth = item.data().maxDepth
          if (maxDepth === 0 || maxDepth === 1 || maxDepth === 2) {
            next[item.id] = maxDepth
          }
        }
        setMaxDepths(next)
      },
    )

    const unsubscribeLikes = onSnapshot(
      collection(db, 'users', userId, 'likes'),
      (snapshot) => {
        if (cancelled) return
        setLikedIds(snapshot.docs.map((item) => item.id))
        setUserReady(true)
      },
      () => setUserReady(true),
    )

    return () => {
      cancelled = true
      unsubscribeSaved()
      unsubscribeProgress()
      unsubscribeLikes()
    }
  }, [usingFirebase, ready, uid])

  const isSaved = useCallback((id: string) => savedIds.includes(id), [savedIds])
  const isLiked = useCallback((id: string) => likedIds.includes(id), [likedIds])

  const toggleSave = useCallback(
    async (id: string) => {
      if (usingFirebase && uid) {
        const db = getFirestoreDb()
        const ref = doc(db, 'users', uid, 'saved', id)
        if (savedIds.includes(id)) {
          await deleteDoc(ref)
        } else {
          await setDoc(ref, { savedAt: serverTimestamp() })
        }
        return
      }

      setSavedIds((prev) => {
        const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        persistSavedIds(next)
        return next
      })
    },
    [usingFirebase, uid, savedIds],
  )

  const toggleLike = useCallback(
    async (topic: Topic) => {
      const id = topic.id
      const liked = likedIds.includes(id)

      if (usingFirebase && uid) {
        const db = getFirestoreDb()
        const ref = doc(db, 'users', uid, 'likes', id)
        if (liked) {
          await deleteDoc(ref)
        } else {
          await setDoc(ref, {
            likedAt: serverTimestamp(),
            bucketId: topic.bucketId,
            tags: topic.tags,
          })
        }
        return
      }

      setLikedIds((prev) => {
        const next = liked ? prev.filter((item) => item !== id) : [...prev, id]
        persistLikedIds(next)
        return next
      })
    },
    [usingFirebase, uid, likedIds],
  )

  const removeSave = useCallback(
    async (id: string) => {
      if (usingFirebase && uid) {
        await deleteDoc(doc(getFirestoreDb(), 'users', uid, 'saved', id))
        return
      }

      setSavedIds((prev) => {
        const next = prev.filter((item) => item !== id)
        persistSavedIds(next)
        return next
      })
    },
    [usingFirebase, uid],
  )

  const removeLike = useCallback(
    async (id: string) => {
      if (usingFirebase && uid) {
        await deleteDoc(doc(getFirestoreDb(), 'users', uid, 'likes', id))
        return
      }

      setLikedIds((prev) => {
        const next = prev.filter((item) => item !== id)
        persistLikedIds(next)
        return next
      })
    },
    [usingFirebase, uid],
  )

  const recordMaxDepth = useCallback(
    async (topicId: string, depth: DepthLevel) => {
      setMaxDepths((prev) => {
        const current = prev[topicId] ?? 0
        if (depth <= current) return prev
        return { ...prev, [topicId]: depth }
      })

      if (!usingFirebase || !uid) return

      const ref = doc(getFirestoreDb(), 'users', uid, 'progress', topicId)
      const snap = await getDoc(ref)
      const stored = snap.data()?.maxDepth ?? 0
      if (depth <= stored) return

      await setDoc(
        ref,
        { maxDepth: depth, updatedAt: serverTimestamp() },
        { merge: true },
      )
    },
    [usingFirebase, uid],
  )

  return {
    savedIds,
    likedIds,
    maxDepths,
    isSaved,
    isLiked,
    toggleSave,
    toggleLike,
    removeSave,
    removeLike,
    recordMaxDepth,
    userReady,
  }
}
