import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { onAuthStateChanged, signInAnonymously, type User } from 'firebase/auth'
import { isFirebaseConfigured } from '../lib/firebase/config'
import {
  authErrorMessage,
  handleGoogleRedirectResult,
  profileFromUser,
  signInWithGoogle as googleSignIn,
  signOutToAnonymous,
  type AuthUserProfile,
} from '../lib/firebase/auth'
import { initFirebase } from '../lib/firebase/init'

interface FirebaseContextValue {
  ready: boolean
  uid: string | null
  error: string | null
  usingFirebase: boolean
  profile: AuthUserProfile | null
  authBusy: boolean
  signInWithGoogle: () => Promise<User | null>
  signOut: () => Promise<void>
}

const FirebaseContext = createContext<FirebaseContextValue>({
  ready: true,
  uid: null,
  error: null,
  usingFirebase: false,
  profile: null,
  authBusy: false,
  signInWithGoogle: async () => null,
  signOut: async () => {},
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
  const [profile, setProfile] = useState<AuthUserProfile | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [authBusy, setAuthBusy] = useState(false)

  useEffect(() => {
    if (!usingFirebase) return

    let cancelled = false
    let unsubscribe: (() => void) | undefined

    ;(async () => {
      try {
        const { auth } = initFirebase()

        await handleGoogleRedirectResult().catch(() => {
          // No pending redirect result.
        })

        if (cancelled) return

        unsubscribe = onAuthStateChanged(auth, async (user: User | null) => {
          if (cancelled) return

          try {
            if (!user) {
              await signInAnonymously(auth)
              return
            }
            setUid(user.uid)
            setProfile(profileFromUser(user))
            setReady(true)
            setAuthBusy(false)
          } catch (err) {
            setError(err instanceof Error ? err.message : 'Authentication failed')
            setReady(true)
            setAuthBusy(false)
          }
        })
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to initialize Firebase')
        setReady(true)
      }
    })()

    return () => {
      cancelled = true
      unsubscribe?.()
    }
  }, [usingFirebase])

  const signInWithGoogle = useCallback(async () => {
    if (!usingFirebase) return null
    setAuthBusy(true)
    setError(null)
    try {
      return await googleSignIn()
    } catch (err) {
      setError(authErrorMessage(err))
      setAuthBusy(false)
      throw err
    }
  }, [usingFirebase])

  const signOut = useCallback(async () => {
    if (!usingFirebase) return
    setAuthBusy(true)
    setError(null)
    try {
      await signOutToAnonymous()
    } catch (err) {
      setError(authErrorMessage(err))
      setAuthBusy(false)
      throw err
    }
  }, [usingFirebase])

  const value = useMemo(
    () => ({
      ready,
      uid,
      error,
      usingFirebase,
      profile,
      authBusy,
      signInWithGoogle,
      signOut,
    }),
    [ready, uid, error, usingFirebase, profile, authBusy, signInWithGoogle, signOut],
  )

  return <FirebaseContext.Provider value={value}>{children}</FirebaseContext.Provider>
}
