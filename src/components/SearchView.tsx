import { useEffect, useMemo, useRef, useState } from 'react'
import { logSearchQuery } from '../lib/searchAnalytics'
import { searchTopics } from '../lib/searchTopics'
import { addRecentSearch, loadRecentSearches } from '../lib/storage'
import { splitBodyParagraphs } from '../lib/formatBodyText'
import type { Topic } from '../types/topic'

interface SearchViewProps {
  topics: Topic[]
  bucketIds: string[]
  bucketNameById: Record<string, string>
  usingFirebase: boolean
  uid: string | null
  onOpenTopic: (topicId: string) => void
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

export function SearchView({
  topics,
  bucketIds,
  bucketNameById,
  usingFirebase,
  uid,
  onOpenTopic,
}: SearchViewProps) {
  const [query, setQuery] = useState('')
  const [recentSearches, setRecentSearches] = useState(loadRecentSearches)
  const [includeAllBuckets, setIncludeAllBuckets] = useState(false)
  const lastLoggedQuery = useRef('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const searchableTopics = useMemo(
    () => (includeAllBuckets ? topics : topics.filter((topic) => bucketIds.includes(topic.bucketId))),
    [topics, bucketIds, includeAllBuckets],
  )

  const results = useMemo(
    () => searchTopics(searchableTopics, query, bucketNameById),
    [searchableTopics, query, bucketNameById],
  )

  useEffect(() => {
    const trimmed = query.trim()
    if (trimmed.length < 2) return

    const timer = window.setTimeout(() => {
      if (lastLoggedQuery.current === trimmed) return
      lastLoggedQuery.current = trimmed
      void logSearchQuery(
        { query: trimmed, resultCount: results.length },
        { usingFirebase, uid },
      )
    }, 600)

    return () => window.clearTimeout(timer)
  }, [query, results.length, usingFirebase, uid])

  function handleSubmit() {
    const trimmed = query.trim()
    if (trimmed.length < 2) return
    setRecentSearches(addRecentSearch(trimmed))
    void logSearchQuery({ query: trimmed, resultCount: results.length }, { usingFirebase, uid })
    lastLoggedQuery.current = trimmed
  }

  function handleOpen(topicId: string) {
    const trimmed = query.trim()
    if (trimmed.length >= 2) {
      setRecentSearches(addRecentSearch(trimmed))
      void logSearchQuery(
        { query: trimmed, resultCount: results.length, selectedTopicId: topicId },
        { usingFirebase, uid },
      )
    }
    onOpenTopic(topicId)
  }

  function applyRecentSearch(value: string) {
    setQuery(value)
    lastLoggedQuery.current = ''
  }

  return (
    <div className="flex h-full flex-col">
      <header className="shrink-0 border-b border-[var(--color-border)] px-4 pb-3 pt-2">
        <h2 className="text-xl font-bold">Search topics</h2>
        <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">
          Find by title, tag, or category. We log popular searches to add missing topics.
        </p>

        <div className="mt-3 flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-card)] px-3">
          <svg className="h-4 w-4 shrink-0 text-[var(--color-text-muted)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3-3" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              lastLoggedQuery.current = ''
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter') handleSubmit()
            }}
            placeholder="e.g. binary search, RAG, OAuth"
            className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none placeholder:text-[var(--color-text-muted)]"
            enterKeyHint="search"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                lastLoggedQuery.current = ''
              }}
              aria-label="Clear search"
              className="text-xs text-[var(--color-text-muted)]"
            >
              Clear
            </button>
          )}
        </div>

        <label className="mt-2 flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
          <input
            type="checkbox"
            checked={includeAllBuckets}
            onChange={(event) => setIncludeAllBuckets(event.target.checked)}
            className="rounded border-[var(--color-border)]"
          />
          Search all buckets (not just your interests)
        </label>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-3">
        {query.trim().length < 2 ? (
          <div className="space-y-4">
            {recentSearches.length > 0 && (
              <section>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
                  Recent searches
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {recentSearches.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => applyRecentSearch(item)}
                      className="rounded-full border border-[var(--color-border)] bg-[var(--color-surface-card)] px-3 py-1.5 text-xs text-[var(--color-text)]"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </section>
            )}
            <p className="text-sm text-[var(--color-text-muted)]">
              Type at least 2 characters. Try a concept, interview topic, or technology name.
            </p>
          </div>
        ) : results.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--color-border)] px-4 py-8 text-center">
            <p className="font-medium">No topics found for “{query.trim()}”</p>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">
              This search was recorded so we can prioritize new content. Try a broader term or enable
              “Search all buckets”.
            </p>
          </div>
        ) : (
          <ul className="space-y-2.5">
            {results.map(({ topic, matchReason }) => (
              <SearchResultRow
                key={topic.id}
                topic={topic}
                bucketLabel={bucketNameById[topic.bucketId] ?? topic.category}
                inInterests={bucketIds.includes(topic.bucketId)}
                matchReason={matchReason}
                onOpen={() => handleOpen(topic.id)}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

interface SearchResultRowProps {
  topic: Topic
  bucketLabel: string
  inInterests: boolean
  matchReason: 'title' | 'tag' | 'category' | 'body'
  onOpen: () => void
}

function SearchResultRow({
  topic,
  bucketLabel,
  inInterests,
  matchReason,
  onOpen,
}: SearchResultRowProps) {
  const accent = CATEGORY_COLORS[topic.category] ?? 'var(--color-accent)'
  const preview = splitBodyParagraphs(topic.layers.overview, 2)[0] ?? topic.layers.overview

  const matchLabel =
    matchReason === 'title'
      ? 'Title match'
      : matchReason === 'tag'
        ? 'Tag match'
        : matchReason === 'category'
          ? 'Category match'
          : 'Content match'

  return (
    <li>
      <button
        type="button"
        onClick={onOpen}
        className="w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface-card)] px-4 py-3.5 text-left transition-colors hover:border-[var(--color-accent-muted)]"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                style={{ backgroundColor: `${accent}22`, color: accent }}
              >
                {bucketLabel}
              </span>
              <span className="text-[10px] text-[var(--color-text-muted)]">{matchLabel}</span>
              {!inInterests && (
                <span className="text-[10px] text-[var(--color-depth-2)]">Outside interests</span>
              )}
            </div>
            <h3 className="mt-2 font-semibold leading-snug">{topic.title}</h3>
            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
              {preview}
            </p>
          </div>
          <span className="shrink-0 text-[var(--color-text-muted)]">→</span>
        </div>
      </button>
    </li>
  )
}
