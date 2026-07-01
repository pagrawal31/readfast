import type { Topic } from '../types/topic'

export interface LikeAffinity {
  buckets: Record<string, number>
  tags: Record<string, number>
}

export function computeLikeAffinity(likedTopics: Topic[]): LikeAffinity {
  const buckets: Record<string, number> = {}
  const tags: Record<string, number> = {}

  for (const topic of likedTopics) {
    buckets[topic.bucketId] = (buckets[topic.bucketId] ?? 0) + 1
    for (const tag of topic.tags) {
      tags[tag] = (tags[tag] ?? 0) + 1
    }
  }

  return { buckets, tags }
}

export function scoreTopicForFeed(topic: Topic, affinity: LikeAffinity): number {
  let score = 0
  score += (affinity.buckets[topic.bucketId] ?? 0) * 4

  for (const tag of topic.tags) {
    score += (affinity.tags[tag] ?? 0) * 1.5
  }

  return score
}

export function rankFeedTopics(
  topics: Topic[],
  likedTopics: Topic[],
  bucketOrder: Record<string, number>,
): Topic[] {
  if (likedTopics.length === 0) {
    return [...topics].sort((a, b) => {
      const bucketDiff = (bucketOrder[a.bucketId] ?? 99) - (bucketOrder[b.bucketId] ?? 99)
      if (bucketDiff !== 0) return bucketDiff
      return a.title.localeCompare(b.title)
    })
  }

  const affinity = computeLikeAffinity(likedTopics)

  return [...topics].sort((a, b) => {
    const scoreDiff = scoreTopicForFeed(b, affinity) - scoreTopicForFeed(a, affinity)
    if (scoreDiff !== 0) return scoreDiff

    const bucketDiff = (bucketOrder[a.bucketId] ?? 99) - (bucketOrder[b.bucketId] ?? 99)
    if (bucketDiff !== 0) return bucketDiff

    return a.title.localeCompare(b.title)
  })
}
