import type { DepthLevel } from '../types/topic'
import { DEPTH_LABELS } from '../types/topic'

interface DepthIndicatorProps {
  depth: DepthLevel
}

const DEPTH_COLORS = ['var(--color-depth-1)', 'var(--color-depth-2)', 'var(--color-depth-3)']

export function DepthIndicator({ depth }: DepthIndicatorProps) {
  return (
    <div className="flex items-center gap-2">
      {DEPTH_LABELS.map((label, index) => {
        const active = index <= depth
        return (
          <div key={label} className="flex flex-col items-center gap-1">
            <div
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: index === depth ? 28 : 20,
                backgroundColor: active ? DEPTH_COLORS[index] : 'var(--color-border)',
                opacity: active ? 1 : 0.4,
              }}
            />
            <span
              className="text-[10px] font-medium uppercase tracking-wide transition-colors"
              style={{ color: index === depth ? DEPTH_COLORS[index] : 'var(--color-text-muted)' }}
            >
              {label}
            </span>
          </div>
        )
      })}
    </div>
  )
}
