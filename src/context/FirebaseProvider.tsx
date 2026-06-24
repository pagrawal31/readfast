import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { onAuthStateChanged, signInAnonymously, type User } from 'firebase/auth'
import { isFirebaseConfigured } from '../lib/firebase/config'
import { initFirebase } from '../lib/firebase/init'

interface FirebaseContextValue {
  ready: boolean
  uid: string | null
  error: string | null
  usingFirebase: boolean
}

const FirebaseContext = createContext<FirebaseContextValue>({
  ready: true,
  uid: null,
  error: null,
  usingFirebase: false,
})

export function useFirebase() {
  return useContext(FirebaseContext)
}

interface FirebaseProviderProps {
  children: ReactNode
}

export function FirebaseProvider({ children }: FirebaseProviderProps) {
  const usingFirebase = isFirebaseConfigured()
  const [ready, setReady] = useState(!usingFirebase)
  const [uid, setUid] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!usingFirebase) return

    let cancelled = false

    try {
      const { auth } = initFirebase()

      const unsubscribe = onAuthStateChanged(auth, async (user: User | null) => {
        if (cancelled) return

        try {
          if (!user) {
            await signInAnonymously(auth)
            return
          }
          setUid(user.uid)
          setReady(true)
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Authentication failed')
          setReady(true)
        }
      })

      return () => {
        cancelled = true
        unsubscribe()
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to initialize Firebase')
      setReady(true)
    }
  }, [usingFirebase])

  return (
    <FirebaseContext.Provider value={{ ready, uid, error, usingFirebase }}>
      {children}
    </FirebaseContext.Provider>
  )
}
