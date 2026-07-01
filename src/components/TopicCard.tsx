import { useRef, useState } from 'react'
import { AnimatePresence, motion, type PanInfo } from 'framer-motion'
import type { DepthLevel, ExternalLink, Topic } from '../types/topic'
import { DepthIndicator } from './DepthIndicator'
import { FormattedBody } from './FormattedBody'

const SWIPE_THRESHOLD = 80
const DOUBLE_TAP_MS = 320

interface TopicCardProps {
  topic: Topic
  bucketName?: string
  depth: DepthLevel
  isSaved: boolean
  isLiked: boolean
  onDepthChange: (depth: DepthLevel) => void
  onToggleSave: () => void
  onToggleLike: () => void
  onShare: () => void
  onFlagContent: () => void
}

const CATEGORY_COLORS: Record<string, string> = {
  'System Design': '#5b8def',
  DSA: '#4ade80',
  JavaScript: '#fbbf24',
  Databases: '#f472b6',
  Networking: '#a78bfa',
  APIs: '#38bdf8',
  Security: '#fb923c',
  'Dev Tools': '#94a3b8',
  AI: '#c084fc',
  'AI Basics': '#86efac',
}

const LINK_TYPE_LABELS = {
  youtube: 'Video',
  article: 'Article',
  docs: 'Docs',
} as const

function LinkIcon({ type }: { type: ExternalLink['type'] }) {
  if (type === 'youtube') {
    return (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 00.5 6.2 31 31 0 000 12a31 31 0 00.6 5.8 3 3 0 002.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.5-5.8zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
      </svg>
    )
  }
  if (type === 'docs') {
    return (
      <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
      </svg>
    )
  }
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
    </svg>
  )
}

function DeepDiveLinks({ links, accent }: { links: ExternalLink[]; accent: string }) {
  if (links.length === 0) {
    return (
      <p className="text-sm text-[var(--color-text-muted)]">
        No external resources for this topic yet. Check back after the next content update.
      </p>
    )
  }

  return (
    <ul className="space-y-2.5">
      {links.map((link) => (
        <li key={link.url}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3.5 py-3 transition-colors hover:border-[var(--color-accent-muted)]"
            style={{ color: accent }}
          >
            <LinkIcon type={link.type} />
            <span className="min-w-0 flex-1">
              <span className="block text-[11px] font-semibold uppercase tracking-wide opacity-70">
                {LINK_TYPE_LABELS[link.type]}
              </span>
              <span className="mt-0.5 block text-sm leading-snug text-[var(--color-text)]">
                {link.title}
              </span>
            </span>
            <span className="shrink-0 text-[var(--color-text-muted)]">↗</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

function HeartIcon({ filled, color }: { filled: boolean; color: string }) {
  return (
    <svg
      className="h-5 w-5 transition-colors"
      viewBox="0 0 24 24"
      fill={filled ? color : 'none'}
      stroke={filled ? color : 'currentColor'}
      strokeWidth={2}
    >
      <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z" />
    </svg>
  )
}

export function TopicCard({
  topic,
  bucketName,
  depth,
  isSaved,
  isLiked,
  onDepthChange,
  onToggleSave,
  onToggleLike,
  onShare,
  onFlagContent,
}: TopicCardProps) {
  const accent = CATEGORY_COLORS[topic.category] ?? 'var(--color-accent)'
  const lastTapAt = useRef(0)
  const [likeBurst, setLikeBurst] = useState(false)

  function handleDragEnd(_: unknown, info: PanInfo) {
    const { offset, velocity } = info

    if (offset.x > SWIPE_THRESHOLD || velocity.x > 400) {
      if (depth < 2) onDepthChange((depth + 1) as DepthLevel)
      return
    }

    if (offset.x < -SWIPE_THRESHOLD || velocity.x < -400) {
      if (depth > 0) onDepthChange((depth - 1) as DepthLevel)
    }
  }

  function triggerLikeBurst() {
    setLikeBurst(true)
    window.setTimeout(() => setLikeBurst(false), 700)
  }

  function handleContentTap() {
    const now = Date.now()
    if (now - lastTapAt.current <= DOUBLE_TAP_MS) {
      if (!isLiked) {
        onToggleLike()
        triggerLikeBurst()
      }
      lastTapAt.current = 0
      return
    }
    lastTapAt.current = now
  }

  const swipeHint =
    depth === 0
      ? 'Double-tap to like · swipe right for explain'
      : depth === 1
        ? 'Swipe right for curated links'
        : null

  return (
    <motion.article
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.15}
      onDragEnd={handleDragEnd}
      className="relative flex h-full w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface-card)] shadow-2xl touch-pan-y"
      style={{ boxShadow: `0 24px 48px -12px ${accent}22` }}
    >
      <div
        className="absolute inset-x-0 top-0 h-1"
        style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }}
      />

      <AnimatePresence>
        {likeBurst && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.4 }}
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.6 }}
              animate={{ scale: 1.2 }}
              exit={{ scale: 1.6, opacity: 0 }}
              className="rounded-full bg-[#f472b6]/15 p-6"
            >
              <HeartIcon filled color="#f472b6" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="flex shrink-0 items-start justify-between gap-3 px-6 pt-6 pb-2">
        <div className="min-w-0 flex-1">
          <span
            className="inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider"
            style={{ backgroundColor: `${accent}22`, color: accent }}
          >
            {bucketName ?? topic.category}
          </span>
          <h2 className="mt-3 text-xl font-bold leading-snug tracking-tight sm:text-2xl">{topic.title}</h2>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleLike}
            aria-label={isLiked ? 'Unlike topic' : 'Like topic'}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-2.5 transition-colors hover:border-[var(--color-accent-muted)]"
          >
            <HeartIcon filled={isLiked} color="#f472b6" />
          </button>
          <button
            type="button"
            onClick={onToggleSave}
            aria-label={isSaved ? 'Remove from saved' : 'Save topic'}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-2.5 transition-colors hover:border-[var(--color-accent-muted)]"
          >
            <svg
              className="h-5 w-5 transition-colors"
              viewBox="0 0 24 24"
              fill={isSaved ? accent : 'none'}
              stroke={isSaved ? accent : 'currentColor'}
              strokeWidth={2}
            >
              <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
            </svg>
          </button>
          <button
            type="button"
            onClick={onShare}
            aria-label="Share topic"
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] p-2.5 transition-colors hover:border-[var(--color-accent-muted)]"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" />
            </svg>
          </button>
        </div>
      </header>

      <div className="shrink-0 px-6 py-2">
        <DepthIndicator depth={depth} />
      </div>

      <div
        className="relative flex-1 overflow-y-auto px-6 py-3"
        onClick={handleContentTap}
        role="presentation"
      >
        <motion.div
          key={`${topic.id}-${depth}`}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25 }}
          className="space-y-1"
        >
          {depth === 2 ? (
            <>
              <p className="mb-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
                Curated videos, articles, and docs to go further on this topic.
              </p>
              <DeepDiveLinks links={topic.layers.links} accent={accent} />
            </>
          ) : (
            <FormattedBody
              text={depth === 0 ? topic.layers.overview : topic.layers.explain}
              variant={depth === 0 ? 'overview' : 'explain'}
            />
          )}
        </motion.div>

        {depth !== 2 && (
          <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--color-border)]/60 pt-4">
            {topic.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-[var(--color-surface-raised)] px-2 py-0.5 font-mono text-[11px] text-[var(--color-text-muted)]"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <footer className="shrink-0 border-t border-[var(--color-border)] px-6 py-4">
        <div className="flex items-center justify-between gap-2 text-xs text-[var(--color-text-muted)]">
          <span className="min-w-0 flex-1 leading-snug">
            {swipeHint ? (
              <>
                <span className="mr-1 text-base">→</span>
                {swipeHint}
              </>
            ) : (
              <span className="text-[var(--color-depth-3)]">Tap a link to open in browser</span>
            )}
          </span>
          {depth > 0 && (
            <button
              type="button"
              onClick={() => onDepthChange((depth - 1) as DepthLevel)}
              className="shrink-0 rounded-lg px-2 py-1 hover:bg-[var(--color-surface-raised)]"
            >
              ← Back
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={onFlagContent}
          className="mt-2 flex items-center gap-1.5 text-[11px] text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]"
        >
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
            <line x1="4" y1="22" x2="4" y2="15" />
          </svg>
          Flag content for improvement
        </button>
      </footer>
    </motion.article>
  )
}
