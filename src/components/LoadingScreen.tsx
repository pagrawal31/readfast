interface LoadingScreenProps {
  message?: string
}

export function LoadingScreen({ message = 'Loading topics…' }: LoadingScreenProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 bg-[var(--color-surface)] px-6">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-[var(--color-border)] border-t-[var(--color-accent)]" />
      <p className="text-sm text-[var(--color-text-muted)]">{message}</p>
    </div>
  )
}
