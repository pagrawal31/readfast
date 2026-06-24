import { topics } from '../data/topics'
import type { Topic } from '../types/topic'

export function getTopicById(id: string): Topic | undefined {
  return topics.find((topic) => topic.id === id)
}

export function getTopicIndex(id: string): number {
  return topics.findIndex((topic) => topic.id === id)
}

export { topics }
