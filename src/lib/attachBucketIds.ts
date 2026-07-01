import { topicBucketMap } from '../data/topicBucketMap'
import type { Topic, TopicCategory } from '../types/topic'

type TopicWithoutBucket = Omit<Topic, 'bucketId'>

const CATEGORY_BUCKET: Record<TopicCategory, string> = {
  'System Design': 'system-design',
  DSA: 'dsa',
  JavaScript: 'javascript',
  Databases: 'databases',
  Networking: 'networking',
  APIs: 'apis',
  Security: 'security',
  'Dev Tools': 'dev-tools',
  AI: 'ai',
  'AI Basics': 'ai-basics',
}

export function attachBucketIds(topics: TopicWithoutBucket[]): Topic[] {
  return topics.map((topic) => ({
    ...topic,
    bucketId: topicBucketMap[topic.id] ?? CATEGORY_BUCKET[topic.category] ?? 'system-design',
  }))
}
