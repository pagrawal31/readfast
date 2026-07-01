import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FeedHeader } from './FeedHeader'
import { TopicCard } from './TopicCard'
import type { DepthLevel, Topic } from '../types/topic'

interface FeedViewProps {
  index: number
  total: number
  direction: number
  depth: DepthLevel
  topic: Topic
  bucketName?: string
  isSaved: boolean
  isLiked: boolean
  showOnboarding: boolean
  onNext: () => void
  onPrev: () => void
  onDepthChange: (depth: DepthLevel) => void
  onToggleSave: () => void
  onToggleLike: () => void
  onShare: () => void
  onFlagContent: () => void
}

export function FeedView({
  index,
  total,
  direction,
  depth,
  topic,
  bucketName,
  isSaved,
  isLiked,
  showOnboarding,
  onNext,
  onPrev,
  onDepthChange,
  onToggleSave,
  onToggleLike,
  onShare,
  onFlagContent,
}: FeedViewProps) {
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (showOnboarding) return
      if (e.key === 'ArrowDown' || (e.key === 'ArrowRight' && e.metaKey)) onNext()
      if (e.key === 'ArrowUp' || (e.key === 'ArrowLeft' && e.metaKey)) onPrev()
      if (e.key === 'ArrowRight' && !e.metaKey && depth < 2) {
        onDepthChange((depth + 1) as DepthLevel)
      }
      if (e.key === 'ArrowLeft' && !e.metaKey && depth > 0) {
        onDepthChange((depth - 1) as DepthLevel)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [showOnboarding, onNext, onPrev, depth, onDepthChange])

  return (
    <>
      <FeedHeader current={index} total={total} />

      <main className="relative flex flex-1 flex-col items-center justify-center px-4 pb-2">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={topic.id}
            custom={direction}
            initial={{ opacity: 0, y: direction >= 0 ? 40 : -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: direction >= 0 ? -40 : 40 }}
            transition={{ duration: 0.25 }}
            className="h-[min(calc(100dvh-200px),640px)] w-full"
          >
            <TopicCard
              topic={topic}
              bucketName={bucketName}
              depth={depth}
              isSaved={isSaved}
              isLiked={isLiked}
              onDepthChange={onDepthChange}
              onToggleSave={onToggleSave}
              onToggleLike={onToggleLike}
              onShare={onShare}
              onFlagContent={onFlagContent}
            />
          </motion.div>
        </AnimatePresence>
      </main>

      <nav className="flex shrink-0 items-center justify-center gap-4 px-4 py-2">
        <button
          type="button"
          onClick={onPrev}
          disabled={index === 0}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-raised)] text-lg transition-opacity disabled:opacity-30"
          aria-label="Previous topic"
        >
          ↑
        </button>
        <span className="max-w-[140px] truncate text-center text-xs text-[var(--color-text-muted)]">
          {topic.title}
        </span>
        <button
          type="button"
          onClick={onNext}
          disabled={index === total - 1}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-raised)] text-lg transition-opacity disabled:opacity-30"
          aria-label="Next topic"
        >
          ↓
        </button>
      </nav>
    </>
  )
}
