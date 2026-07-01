import type { DepthLevel, Topic } from '../types/topic'
import { DEPTH_LABELS } from '../types/topic'
import { splitBodyParagraphs } from '../lib/formatBodyText'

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

interface LikedListViewProps {
  topics: Topic[]
  depths: Record<string, DepthLevel>
  bucketNameById: Record<string, string>
  onOpen: (topicId: string) => void
  onUnlike: (topicId: string) => void
}

export function LikedListView({
  topics,
  depths,
  bucketNameById,
  onOpen,
  onUnlike,
}: LikedListViewProps) {
  return (
    <div className="flex h-full flex-col">
      <header className="shrink-0 px-4 pb-3 pt-2">
        <h2 className="text-xl font-bold">Liked topics</h2>
        <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">
          {topics.length === 0
            ? 'Double-tap a card or tap the heart to like topics you enjoy'
            : `${topics.length} topic${topics.length === 1 ? '' : 's'} you liked — we use these to personalize your feed`}
        </p>
      </header>

      <div className="flex-1 overflow-y-auto px-4 pb-4">
        {topics.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 py-16 text-center">
            <div className="rounded-2xl border border-dashed border-[var(--color-border)] p-5">
              <svg
                className="mx-auto h-10 w-10 text-[#f472b6]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z" />
              </svg>
            </div>
            <p className="max-w-[240px] text-sm text-[var(--color-text-muted)]">
              Liked topics appear here and help us show more content in the same buckets and tags.
            </p>
          </div>
        ) : (
          <ul className="space-y-3">
            {topics.map((topic) => (
              <LikedTopicRow
                key={topic.id}
                topic={topic}
                bucketLabel={bucketNameById[topic.bucketId] ?? topic.category}
                depth={depths[topic.id] ?? 0}
                onOpen={() => onOpen(topic.id)}
                onUnlike={() => onUnlike(topic.id)}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

interface LikedTopicRowProps {
  topic: Topic
  bucketLabel: string
  depth: DepthLevel
  onOpen: () => void
  onUnlike: () => void
}

function LikedTopicRow({ topic, bucketLabel, depth, onOpen, onUnlike }: LikedTopicRowProps) {
  const accent = CATEGORY_COLORS[topic.category] ?? 'var(--color-accent)'

  return (
    <li className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-card)]">
      <button type="button" onClick={onOpen} className="w-full px-4 py-3.5 text-left">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                style={{ backgroundColor: `${accent}22`, color: accent }}
              >
                {bucketLabel}
              </span>
              <span className="text-[10px] font-medium text-[#f472b6]">Liked</span>
            </div>
            <h3 className="mt-2 font-semibold leading-snug">{topic.title}</h3>
            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
              {splitBodyParagraphs(topic.layers.overview, 2)[0]}
            </p>
            {depth > 0 && (
              <p className="mt-2 text-[11px] text-[var(--color-text-muted)]">
                Last explored:{' '}
                <span style={{ color: accent }}>{DEPTH_LABELS[depth]}</span>
              </p>
            )}
          </div>
          <span className="shrink-0 text-[var(--color-text-muted)]">→</span>
        </div>
      </button>
      <div className="flex border-t border-[var(--color-border)]">
        <button
          type="button"
          onClick={onOpen}
          className="flex-1 py-2.5 text-xs font-medium text-[var(--color-accent)]"
        >
          Open in feed
        </button>
        <button
          type="button"
          onClick={onUnlike}
          className="flex-1 border-l border-[var(--color-border)] py-2.5 text-xs text-[#f472b6]"
        >
          Unlike
        </button>
      </div>
    </li>
  )
}
