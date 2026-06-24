import { AnimatePresence, motion } from 'framer-motion'
import { APP_NAME } from '../lib/appConfig'

interface CollapsibleTopBarProps {
  visible: boolean
  onHide: () => void
  onReveal: () => void
  onOpenMenu: () => void
}

export function CollapsibleTopBar({ visible, onHide, onReveal, onOpenMenu }: CollapsibleTopBarProps) {
  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.header
            key="top-bar"
            initial={{ y: -56, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -56, opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative z-40 shrink-0 border-b border-[var(--color-border)] bg-[var(--color-surface-raised)]"
            style={{ paddingTop: 'max(0.5rem, env(safe-area-inset-top))' }}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-2.5">
              <div className="min-w-0">
                <h1 className="text-base font-bold tracking-tight">
                  read<span className="text-[var(--color-accent)]">fast</span>
                </h1>
                <p className="text-[10px] text-[var(--color-text-muted)]">{APP_NAME} · IT prep</p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onOpenMenu}
                  aria-label="Open menu"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-card)] text-[var(--color-text)]"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <circle cx="12" cy="5" r="1.75" />
                    <circle cx="12" cy="12" r="1.75" />
                    <circle cx="12" cy="19" r="1.75" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={onHide}
                  aria-label="Hide top bar"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-card)] text-[var(--color-text-muted)]"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M18 15l-6-6-6 6" />
                  </svg>
                </button>
              </div>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!visible && (
          <motion.button
            key="reveal-strip"
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onReveal}
            aria-label="Show top bar"
            className="fixed inset-x-0 top-0 z-50 flex items-end justify-center border-b border-[var(--color-border)]/50 bg-[var(--color-surface-raised)]/90 backdrop-blur-sm"
            style={{
              height: 'max(28px, calc(env(safe-area-inset-top) + 12px))',
              paddingTop: 'env(safe-area-inset-top)',
            }}
          >
            <span className="mb-1 h-1 w-10 rounded-full bg-[var(--color-text-muted)]/50" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}
