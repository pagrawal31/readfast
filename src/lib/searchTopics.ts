import type { Topic } from '../types/topic'
import { splitBodyParagraphs } from './formatBodyText'

export interface SearchResult {
  topic: Topic
  score: number
  matchReason: 'title' | 'tag' | 'category' | 'body'
}

function normalizeQuery(query: string): string {
  return query.toLowerCase().trim().replace(/\s+/g, ' ')
}

export function querySlug(query: string): string {
  return normalizeQuery(query)
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .slice(0, 80)
}

export function searchTopics(
  topics: Topic[],
  query: string,
  bucketNameById: Record<string, string>,
): SearchResult[] {
  const normalized = normalizeQuery(query)
  if (normalized.length < 2) return []

  const terms = normalized.split(' ').filter(Boolean)
  const results: SearchResult[] = []

  for (const topic of topics) {
    const title = topic.title.toLowerCase()
    const category = topic.category.toLowerCase()
    const bucketName = (bucketNameById[topic.bucketId] ?? '').toLowerCase()
    const tags = topic.tags.map((tag) => tag.toLowerCase())
    const overviewLead = (
      splitBodyParagraphs(topic.layers.overview, 2)[0] ?? topic.layers.overview
    ).toLowerCase()

    let score = 0
    let matchReason: SearchResult['matchReason'] = 'body'

    for (const term of terms) {
      if (title.includes(term)) {
        score += title.startsWith(term) ? 12 : 8
        matchReason = 'title'
      }
      if (tags.some((tag) => tag.includes(term))) {
        score += 6
        if (matchReason === 'body') matchReason = 'tag'
      }
      if (category.includes(term) || bucketName.includes(term)) {
        score += 4
        if (matchReason === 'body') matchReason = 'category'
      }
      if (overviewLead.includes(term)) {
        score += 2
      }
    }

    if (score > 0) {
      results.push({ topic, score, matchReason })
    }
  }

  return results.sort((a, b) => b.score - a.score || a.topic.title.localeCompare(b.topic.title))
}
