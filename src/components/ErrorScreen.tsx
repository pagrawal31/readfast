interface ErrorScreenProps {
  title: string
  message: string
}

export function ErrorScreen({ title, message }: ErrorScreenProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-3 bg-[var(--color-surface)] px-6 text-center">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="max-w-sm text-sm text-[var(--color-text-muted)]">{message}</p>
    </div>
  )
}
