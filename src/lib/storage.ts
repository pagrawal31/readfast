export const ONBOARDING_KEY = 'readfast-onboarding-seen'
export const SAVED_KEY = 'readfast-saved-topics'
export const LIKES_KEY = 'readfast-liked-topics'
export const MIGRATED_KEY = 'readfast-firebase-migrated'
export const LIKES_MIGRATED_KEY = 'readfast-likes-migrated'
export const INTERESTS_KEY = 'readfast-selected-buckets'
export const TOP_BAR_VISIBLE_KEY = 'readfast-top-bar-visible'
export const RECENT_SEARCHES_KEY = 'readfast-recent-searches'
export const PENDING_SEARCH_LOGS_KEY = 'readfast-pending-search-logs'
export const PENDING_CONTENT_FEEDBACK_KEY = 'readfast-pending-content-feedback'

export interface LocalInterests {
  bucketIds: string[]
  chosen: boolean
}

export function loadSavedIds(): string[] {
  try {
    const raw = localStorage.getItem(SAVED_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.filter((id): id is string => typeof id === 'string')
  } catch {
    return []
  }
}

export function persistSavedIds(ids: string[]): void {
  localStorage.setItem(SAVED_KEY, JSON.stringify(ids))
}

export function loadLikedIds(): string[] {
  try {
    const raw = localStorage.getItem(LIKES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.filter((id): id is string => typeof id === 'string')
  } catch {
    return []
  }
}

export function persistLikedIds(ids: string[]): void {
  localStorage.setItem(LIKES_KEY, JSON.stringify(ids))
}

export function loadLocalInterests(): LocalInterests {
  try {
    const raw = localStorage.getItem(INTERESTS_KEY)
    if (!raw) return { bucketIds: [], chosen: false }
    const parsed = JSON.parse(raw) as unknown
    if (!parsed || typeof parsed !== 'object') return { bucketIds: [], chosen: false }
    const data = parsed as Record<string, unknown>
    const bucketIds = Array.isArray(data.bucketIds)
      ? data.bucketIds.filter((id): id is string => typeof id === 'string')
      : []
    return { bucketIds, chosen: Boolean(data.chosen) }
  } catch {
    return { bucketIds: [], chosen: false }
  }
}

export function persistLocalInterests(interests: LocalInterests): void {
  localStorage.setItem(INTERESTS_KEY, JSON.stringify(interests))
}

export function hasSeenOnboarding(): boolean {
  return Boolean(localStorage.getItem(ONBOARDING_KEY))
}

export function markOnboardingSeen(): void {
  localStorage.setItem(ONBOARDING_KEY, '1')
}

export function loadTopBarVisible(): boolean {
  try {
    const raw = localStorage.getItem(TOP_BAR_VISIBLE_KEY)
    if (raw === null) return true
    return raw !== '0'
  } catch {
    return true
  }
}

export function persistTopBarVisible(visible: boolean): void {
  localStorage.setItem(TOP_BAR_VISIBLE_KEY, visible ? '1' : '0')
}

export function loadRecentSearches(): string[] {
  try {
    const raw = localStorage.getItem(RECENT_SEARCHES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item): item is string => typeof item === 'string').slice(0, 8)
  } catch {
    return []
  }
}

export function persistRecentSearches(queries: string[]): void {
  localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(queries.slice(0, 8)))
}

export function addRecentSearch(query: string): string[] {
  const trimmed = query.trim()
  if (trimmed.length < 2) return loadRecentSearches()

  const next = [trimmed, ...loadRecentSearches().filter((item) => item.toLowerCase() !== trimmed.toLowerCase())].slice(
    0,
    8,
  )
  persistRecentSearches(next)
  return next
}

export interface PendingSearchLog {
  query: string
  resultCount: number
  selectedTopicId?: string
}

export function loadPendingSearchLogs(): PendingSearchLog[] {
  try {
    const raw = localStorage.getItem(PENDING_SEARCH_LOGS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item): item is PendingSearchLog => {
      if (!item || typeof item !== 'object') return false
      const data = item as Record<string, unknown>
      return typeof data.query === 'string' && typeof data.resultCount === 'number'
    })
  } catch {
    return []
  }
}

export function persistPendingSearchLogs(logs: PendingSearchLog[]): void {
  localStorage.setItem(PENDING_SEARCH_LOGS_KEY, JSON.stringify(logs))
}

export type PendingContentFeedback = {
  topicId: string
  topicTitle: string
  bucketId: string
  category: string
  depth: 0 | 1 | 2
  issueType: string
  helpful: 'helpful' | 'needs_improvement' | null
  comment: string
}

export function loadPendingContentFeedback(): PendingContentFeedback[] {
  try {
    const raw = localStorage.getItem(PENDING_CONTENT_FEEDBACK_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item): item is PendingContentFeedback => {
      if (!item || typeof item !== 'object') return false
      const data = item as Record<string, unknown>
      return typeof data.topicId === 'string' && typeof data.issueType === 'string'
    })
  } catch {
    return []
  }
}

export function persistPendingContentFeedback(logs: PendingContentFeedback[]): void {
  localStorage.setItem(PENDING_CONTENT_FEEDBACK_KEY, JSON.stringify(logs))
}
