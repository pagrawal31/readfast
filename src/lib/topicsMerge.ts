import type { Topic } from '../types/topic'

/** Remote Firestore topics win on id clash; bundled topics fill gaps until re-seeded. */
export function mergeTopics(remote: Topic[], bundled: Topic[]): Topic[] {
  const byId = new Map<string, Topic>()

  for (const topic of bundled) {
    byId.set(topic.id, topic)
  }
  for (const topic of remote) {
    byId.set(topic.id, topic)
  }

  return [...byId.values()]
}

export function countByBucket(topics: Topic[]): Record<string, number> {
  const counts: Record<string, number> = {}
  for (const topic of topics) {
    counts[topic.bucketId] = (counts[topic.bucketId] ?? 0) + 1
  }
  return counts
}
