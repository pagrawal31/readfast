import { bucketIdForTopic } from '../data/topicBucketMap'
import type { Topic } from '../types/topic'

type TopicWithoutBucket = Omit<Topic, 'bucketId'>

export function attachBucketIds(topics: TopicWithoutBucket[]): Topic[] {
  return topics.map((topic) => ({
    ...topic,
    bucketId: bucketIdForTopic(topic.id),
  }))
}
