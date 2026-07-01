export type AppTab = 'feed' | 'search' | 'liked' | 'saved'

interface BottomTabBarProps {
  active: AppTab
  likedCount: number
  savedCount: number
  onChange: (tab: AppTab) => void
}

export function BottomTabBar({ active, likedCount, savedCount, onChange }: BottomTabBarProps) {
  return (
    <nav
      className="flex shrink-0 border-t border-[var(--color-border)] bg-[var(--color-surface-raised)]"
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <TabButton
        label="Feed"
        active={active === 'feed'}
        onClick={() => onChange('feed')}
        icon={
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
          </svg>
        }
      />
      <TabButton
        label="Search"
        active={active === 'search'}
        onClick={() => onChange('search')}
        icon={
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3-3" />
          </svg>
        }
      />
      <TabButton
        label="Liked"
        active={active === 'liked'}
        onClick={() => onChange('liked')}
        badge={likedCount > 0 ? likedCount : undefined}
        icon={
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z" />
          </svg>
        }
      />
      <TabButton
        label="Saved"
        active={active === 'saved'}
        onClick={() => onChange('saved')}
        badge={savedCount > 0 ? savedCount : undefined}
        icon={
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
          </svg>
        }
      />
    </nav>
  )
}

interface TabButtonProps {
  label: string
  active: boolean
  onClick: () => void
  icon: React.ReactNode
  badge?: number
}

function TabButton({ label, active, onClick, icon, badge }: TabButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition-colors ${
        active ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'
      }`}
    >
      <span className="relative">
        {icon}
        {badge !== undefined && (
          <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--color-accent)] px-1 text-[9px] font-bold text-white">
            {badge}
          </span>
        )}
      </span>
      {label}
    </button>
  )
}
