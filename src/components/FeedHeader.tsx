interface FeedHeaderProps {
  current: number
  total: number
}

export function FeedHeader({ current, total }: FeedHeaderProps) {
  return (
    <div className="flex shrink-0 items-center justify-end px-4 py-2">
      <span className="font-mono text-xs text-[var(--color-text-muted)]">
        {current + 1}/{total}
      </span>
    </div>
  )
}
