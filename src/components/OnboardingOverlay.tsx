interface OnboardingOverlayProps {
  onDismiss: () => void
}

export function OnboardingOverlay({ onDismiss }: OnboardingOverlayProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center">
      <div className="w-full max-w-sm rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-card)] p-6 shadow-2xl">
        <h2 className="text-xl font-bold">How readfast works</h2>
        <ul className="mt-4 space-y-3 text-sm text-[var(--color-text-muted)]">
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-depth-1)]/20 text-[var(--color-depth-1)]">
              1
            </span>
            <span>
              <strong className="text-[var(--color-text)]">Overview</strong> — read a ~200-word summary
              in your feed
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-depth-2)]/20 text-[var(--color-depth-2)]">
              →
            </span>
            <span>
              <strong className="text-[var(--color-text)]">Swipe right</strong> — explain, then curated
              videos &amp; articles
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent)]/20 text-[var(--color-accent)]">
              ↓
            </span>
            <span>
              <strong className="text-[var(--color-text)]">Next topic</strong> — use arrows when you&apos;re
              done
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-surface-raised)] text-[var(--color-text-muted)]">
              ★
            </span>
            <span>
              <strong className="text-[var(--color-text)]">Pick interests</strong> — choose buckets
              like AI, DSA, or System Design for your feed
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#f472b6]/20 text-[#f472b6]">
              ♥
            </span>
            <span>
              <strong className="text-[var(--color-text)]">Liked tab</strong> — review topics you
              double-tapped; likes personalize your feed
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-surface-raised)] text-[var(--color-text-muted)]">
              ★
            </span>
            <span>
              <strong className="text-[var(--color-text)]">Saved tab</strong> — bookmark topics to
              review later
            </span>
          </li>
        </ul>
        <button
          type="button"
          onClick={onDismiss}
          className="mt-6 w-full rounded-xl bg-[var(--color-accent)] py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Start learning
        </button>
      </div>
    </div>
  )
}
