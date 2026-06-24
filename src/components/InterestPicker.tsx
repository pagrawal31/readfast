import { useMemo, useState } from 'react'
import type { Bucket } from '../types/bucket'

interface InterestPickerProps {
  buckets: Bucket[]
  initialSelected: string[]
  title?: string
  subtitle?: string
  allowCancel?: boolean
  onCancel?: () => void
  onContinue: (bucketIds: string[]) => void
}

export function InterestPicker({
  buckets,
  initialSelected,
  title = 'Choose your interests',
  subtitle = 'Pick at least one bucket. Your feed will only show topics from what you select. You can change this anytime.',
  allowCancel = false,
  onCancel,
  onContinue,
}: InterestPickerProps) {
  const [selected, setSelected] = useState<Set<string>>(() => new Set(initialSelected))

  const sortedBuckets = useMemo(
    () => [...buckets].sort((a, b) => a.order - b.order),
    [buckets],
  )

  function toggle(id: string) {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div
      className="flex h-full flex-col bg-[var(--color-surface)]"
      style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top))' }}
    >
      <header className="shrink-0 px-5 pb-4 pt-2">
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">{subtitle}</p>
        <p className="mt-2 text-xs text-[var(--color-accent)]">
          {selected.size} bucket{selected.size === 1 ? '' : 's'} selected
        </p>
      </header>

      <div className="flex-1 overflow-y-auto px-5 pb-4">
        <ul className="grid gap-3 sm:grid-cols-2">
          {sortedBuckets.map((bucket) => {
            const active = selected.has(bucket.id)
            return (
              <li key={bucket.id}>
                <button
                  type="button"
                  onClick={() => toggle(bucket.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                    active
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/10'
                      : 'border-[var(--color-border)] bg-[var(--color-surface-card)]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl" aria-hidden>
                      {bucket.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="font-semibold">{bucket.name}</h2>
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-[10px] ${
                            active
                              ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-white'
                              : 'border-[var(--color-border)]'
                          }`}
                        >
                          {active ? '✓' : ''}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-muted)]">
                        {bucket.description}
                      </p>
                    </div>
                  </div>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <footer
        className="shrink-0 border-t border-[var(--color-border)] p-5"
        style={{ paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
      >
        <div className={allowCancel ? 'flex gap-3' : ''}>
          {allowCancel && onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 rounded-xl border border-[var(--color-border)] py-3.5 text-sm font-semibold text-[var(--color-text-muted)]"
            >
              Cancel
            </button>
          )}
          <button
            type="button"
            disabled={selected.size === 0}
            onClick={() => onContinue([...selected])}
            className={`rounded-xl bg-[var(--color-accent)] py-3.5 text-sm font-semibold text-white transition-opacity disabled:opacity-40 ${
              allowCancel ? 'flex-1' : 'w-full'
            }`}
          >
            {allowCancel ? 'Save' : 'Continue to feed'}
          </button>
        </div>
      </footer>
    </div>
  )
}
