import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { APP_VERSION } from '../lib/appConfig'
import {
  openAppRating,
  openFeedback,
  openPrivacyPolicy,
  shareApp,
} from '../lib/appActions'

interface AppMenuSheetProps {
  open: boolean
  onClose: () => void
  onEditInterests: () => void
  onOpenAccount: () => void
  accountLabel?: string
  accountDescription?: string
  signedInEmail?: string | null
}

interface MenuItemProps {
  icon: ReactNode
  label: string
  description?: string
  onClick: () => void
}

function MenuItem({ icon, label, description, onClick }: MenuItemProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors hover:bg-[var(--color-surface-raised)]"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-surface-raised)] text-[var(--color-accent)]">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-medium">{label}</span>
        {description && (
          <span className="mt-0.5 block text-xs text-[var(--color-text-muted)]">{description}</span>
        )}
      </span>
    </button>
  )
}

export function AppMenuSheet({
  open,
  onClose,
  onEditInterests,
  onOpenAccount,
  accountLabel = 'Account',
  accountDescription = 'Optional Google sign-in for sync & personalization',
  signedInEmail,
}: AppMenuSheetProps) {
  function run(action: () => void | Promise<void>) {
    onClose()
    void action()
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-[2px]"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="App menu"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="fixed inset-x-0 bottom-0 z-[70] rounded-t-2xl border border-[var(--color-border)] bg-[var(--color-surface-card)] shadow-2xl"
            style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
          >
            <div className="flex justify-center pt-3">
              <span className="h-1 w-10 rounded-full bg-[var(--color-border)]" />
            </div>
            <div className="px-4 pb-2 pt-3">
              <h2 className="text-lg font-semibold">Menu</h2>
              <p className="text-xs text-[var(--color-text-muted)]">Settings & app actions</p>
            </div>
            <nav className="space-y-0.5 px-2 pb-2">
              {accountLabel && (
                <MenuItem
                  icon={
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" />
                    </svg>
                  }
                  label={accountLabel}
                  description={accountDescription}
                  onClick={() => run(onOpenAccount)}
                />
              )}
              <MenuItem
                icon={
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
                    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
                  </svg>
                }
                label="Interests"
                description="Choose which topic buckets appear in your feed"
                onClick={() => run(onEditInterests)}
              />
              <MenuItem
                icon={
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" />
                  </svg>
                }
                label="Share app"
                description="Tell friends about Readfast"
                onClick={() => run(shareApp)}
              />
              <MenuItem
                icon={
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                  </svg>
                }
                label="Send feedback"
                description={
                  signedInEmail
                    ? 'Suggest topics — we can reply to your Google email'
                    : 'Report bugs or suggest topics'
                }
                onClick={() => run(() => openFeedback({ email: signedInEmail ?? undefined }))}
              />
              <MenuItem
                icon={
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                }
                label="Rate app"
                description="Leave a review on the Play Store"
                onClick={() => run(openAppRating)}
              />
              <MenuItem
                icon={
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                }
                label="Privacy policy"
                onClick={() => run(openPrivacyPolicy)}
              />
            </nav>
            <p className="px-4 pb-1 text-center text-[10px] text-[var(--color-text-muted)]">
              Version {APP_VERSION}
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
