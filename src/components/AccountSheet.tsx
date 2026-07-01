import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useFirebase } from '../context/FirebaseProvider'
import { authErrorMessage } from '../lib/firebase/auth'

interface AccountSheetProps {
  open: boolean
  onClose: () => void
}

const PERSONALIZATION_BENEFITS = [
  {
    title: 'Sync across devices',
    detail: 'Saved topics and reading progress follow your Google account.',
  },
  {
    title: 'Personalized feed',
    detail: 'We can tailor topics to what you explore and save over time.',
  },
  {
    title: 'Better feedback',
    detail: 'Suggest topics or report issues — we can follow up when you are signed in.',
  },
]

export function AccountSheet({ open, onClose }: AccountSheetProps) {
  const { usingFirebase, profile, signInWithGoogle, signOut, authBusy } = useFirebase()
  const [error, setError] = useState<string | null>(null)

  if (!usingFirebase) return null

  const isSignedIn = profile !== null && !profile.isAnonymous

  async function handleGoogleSignIn() {
    setError(null)
    try {
      const user = await signInWithGoogle()
      if (user) onClose()
    } catch (err) {
      setError(authErrorMessage(err))
    }
  }

  async function handleSignOut() {
    setError(null)
    try {
      await signOut()
      onClose()
    } catch (err) {
      setError(authErrorMessage(err))
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close account"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-[2px]"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Account"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="fixed inset-x-0 bottom-0 z-[70] max-h-[85dvh] overflow-y-auto rounded-t-2xl border border-[var(--color-border)] bg-[var(--color-surface-card)] shadow-2xl"
            style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
          >
            <div className="flex justify-center pt-3">
              <span className="h-1 w-10 rounded-full bg-[var(--color-border)]" />
            </div>

            <div className="px-4 pb-4 pt-3">
              <h2 className="text-lg font-semibold">Your account</h2>
              <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                Readfast works without signing in. Use Google only if you want a personalized
                experience.
              </p>

              {isSignedIn ? (
                <div className="mt-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-4">
                  <div className="flex items-center gap-3">
                    {profile.photoURL ? (
                      <img
                        src={profile.photoURL}
                        alt=""
                        className="h-12 w-12 rounded-full border border-[var(--color-border)]"
                      />
                    ) : (
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-accent)]/20 text-lg font-semibold text-[var(--color-accent)]">
                        {(profile.displayName ?? profile.email ?? '?').charAt(0).toUpperCase()}
                      </span>
                    )}
                    <div className="min-w-0">
                      <p className="truncate font-medium">{profile.displayName ?? 'Google account'}</p>
                      {profile.email && (
                        <p className="truncate text-xs text-[var(--color-text-muted)]">{profile.email}</p>
                      )}
                      <p className="mt-1 text-[11px] text-[var(--color-accent)]">Signed in · synced</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleSignOut()}
                    disabled={authBusy}
                    className="mt-4 w-full rounded-xl border border-[var(--color-border)] py-2.5 text-sm font-medium text-[var(--color-text-muted)] disabled:opacity-50"
                  >
                    {authBusy ? 'Signing out…' : 'Sign out'}
                  </button>
                </div>
              ) : (
                <>
                  <div className="mt-5 space-y-3">
                    {PERSONALIZATION_BENEFITS.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3.5 py-3"
                      >
                        <p className="text-sm font-medium">{item.title}</p>
                        <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">{item.detail}</p>
                      </div>
                    ))}
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[var(--color-text-muted)]">
                    Without signing in, you still get the full feed. Your saves stay tied to this
                    device until you link a Google account — then they upgrade to your profile.
                  </p>

                  <button
                    type="button"
                    onClick={() => void handleGoogleSignIn()}
                    disabled={authBusy}
                    className="mt-4 flex w-full items-center justify-center gap-2.5 rounded-xl bg-white py-3 text-sm font-semibold text-gray-800 shadow-sm disabled:opacity-60"
                  >
                    <GoogleIcon />
                    {authBusy ? 'Signing in…' : 'Continue with Google'}
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 w-full py-2.5 text-sm text-[var(--color-text-muted)]"
                  >
                    Not now — keep browsing
                  </button>
                </>
              )}

              {error && (
                <p className="mt-3 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                  {error}
                </p>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function GoogleIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  )
}
