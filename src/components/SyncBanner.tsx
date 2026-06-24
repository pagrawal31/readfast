import type { SyncStatus } from '../hooks/useTopicsFeed'

interface SyncBannerProps {
  status: SyncStatus
}

const LABELS: Record<SyncStatus, string | null> = {
  local: null,
  syncing: 'Loading from cache…',
  synced: null,
  offline: 'Offline — showing cached content',
}

export function SyncBanner({ status }: SyncBannerProps) {
  const label = LABELS[status]
  if (!label) return null

  return (
    <div className="mx-4 mb-1 rounded-lg bg-[var(--color-surface-raised)] px-3 py-1.5 text-center text-[11px] text-[var(--color-text-muted)]">
      {label}
    </div>
  )
}
