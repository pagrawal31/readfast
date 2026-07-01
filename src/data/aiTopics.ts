import { aiTopicsA } from './aiTopicsA'
import { aiTopicsB } from './aiTopicsB'
import type { Topic } from '../types/topic'

export const aiTopics: Omit<Topic, 'bucketId'>[] = [...aiTopicsA, ...aiTopicsB]
