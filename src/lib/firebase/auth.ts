import { Capacitor } from '@capacitor/core'
import {
  GoogleAuthProvider,
  getRedirectResult,
  linkWithPopup,
  linkWithRedirect,
  signInAnonymously,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User,
} from 'firebase/auth'
import { doc, serverTimestamp, setDoc } from 'firebase/firestore'
import { getFirebaseAuth, getFirestoreDb } from './init'

const provider = new GoogleAuthProvider()
provider.setCustomParameters({ prompt: 'select_account' })

export type AuthUserProfile = {
  uid: string
  email: string | null
  displayName: string | null
  photoURL: string | null
  isAnonymous: boolean
}

export function profileFromUser(user: User): AuthUserProfile {
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    photoURL: user.photoURL,
    isAnonymous: user.isAnonymous,
  }
}

async function saveGoogleProfile(user: User): Promise<void> {
  if (user.isAnonymous) return

  const db = getFirestoreDb()
  await setDoc(
    doc(db, 'users', user.uid, 'profile', 'main'),
    {
      email: user.email ?? null,
      displayName: user.displayName ?? null,
      photoURL: user.photoURL ?? null,
      provider: 'google',
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  )
}

function useRedirectFlow(): boolean {
  return Capacitor.isNativePlatform()
}

async function linkOrSignInWithGoogle(user: User | null): Promise<User> {
  const auth = getFirebaseAuth()

  if (useRedirectFlow()) {
    if (user?.isAnonymous) {
      await linkWithRedirect(user, provider)
      throw new Error('redirect')
    }
    await signInWithRedirect(auth, provider)
    throw new Error('redirect')
  }

  if (user?.isAnonymous) {
    const result = await linkWithPopup(user, provider)
    await saveGoogleProfile(result.user)
    return result.user
  }

  const result = await signInWithPopup(auth, provider)
  await saveGoogleProfile(result.user)
  return result.user
}

export async function signInWithGoogle(): Promise<User | null> {
  const auth = getFirebaseAuth()
  const user = auth.currentUser

  try {
    return await linkOrSignInWithGoogle(user)
  } catch (err) {
    if (err instanceof Error && err.message === 'redirect') {
      return null
    }

    const code = typeof err === 'object' && err && 'code' in err ? String(err.code) : ''

    if (code === 'auth/credential-already-in-use' && user?.isAnonymous) {
      if (useRedirectFlow()) {
        await signInWithRedirect(auth, provider)
        return null
      }
      const result = await signInWithPopup(auth, provider)
      await saveGoogleProfile(result.user)
      return result.user
    }

    throw err
  }
}

export async function signOutToAnonymous(): Promise<void> {
  const auth = getFirebaseAuth()
  await signOut(auth)
  await signInAnonymously(auth)
}

export async function handleGoogleRedirectResult(): Promise<User | null> {
  const auth = getFirebaseAuth()
  const result = await getRedirectResult(auth)
  if (!result?.user) return null
  await saveGoogleProfile(result.user)
  return result.user
}

export function authErrorMessage(err: unknown): string {
  const code = typeof err === 'object' && err && 'code' in err ? String(err.code) : ''

  switch (code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Sign-in was cancelled.'
    case 'auth/network-request-failed':
      return 'Network error. Check your connection and try again.'
    case 'auth/account-exists-with-different-credential':
      return 'This email is linked to another sign-in method.'
    case 'auth/credential-already-in-use':
      return 'This Google account is already in use on another profile.'
    default:
      return err instanceof Error ? err.message : 'Sign-in failed. Please try again.'
  }
}
