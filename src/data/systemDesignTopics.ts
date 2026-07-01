import type { Topic } from '../types/topic'
import { systemDesignCoreTopics } from './systemDesignCoreTopics'
import { systemDesignTopicsGenerated } from './systemDesignTopics.generated'

export const systemDesignTopics: Omit<Topic, 'bucketId'>[] = [
  ...systemDesignCoreTopics,
  ...systemDesignTopicsGenerated,
]
