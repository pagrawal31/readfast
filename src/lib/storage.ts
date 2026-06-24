export const ONBOARDING_KEY = 'readfast-onboarding-seen'
export const SAVED_KEY = 'readfast-saved-topics'
export const MIGRATED_KEY = 'readfast-firebase-migrated'
export const INTERESTS_KEY = 'readfast-selected-buckets'
export const TOP_BAR_VISIBLE_KEY = 'readfast-top-bar-visible'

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
