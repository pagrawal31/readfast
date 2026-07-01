import type { DocumentData, QueryDocumentSnapshot } from 'firebase/firestore'
import { bucketIdForTopic } from '../../data/topicBucketMap'
import type { ExternalLink, Topic, TopicCategory, TopicLayers } from '../../types/topic'

const CATEGORIES: TopicCategory[] = [
  'System Design',
  'DSA',
  'JavaScript',
  'Databases',
  'Networking',
  'APIs',
  'Security',
  'Dev Tools',
  'AI',
  'AI Basics',
]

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

function isTopicCategory(value: string): value is TopicCategory {
  return CATEGORIES.includes(value as TopicCategory)
}

function parseLinks(raw: unknown): ExternalLink[] {
  if (!Array.isArray(raw)) return []

  return raw.flatMap((item) => {
    if (!item || typeof item !== 'object') return []
    const link = item as Record<string, unknown>
    if (typeof link.title !== 'string' || typeof link.url !== 'string') return []
    const type = link.type
    if (type !== 'youtube' && type !== 'article' && type !== 'docs') return []
    return [{ title: link.title, url: link.url, type }]
  })
}

function parseLayers(raw: unknown): TopicLayers | null {
  if (!raw || typeof raw !== 'object') return null
  const layers = raw as Record<string, unknown>

  const overview =
    typeof layers.overview === 'string'
      ? layers.overview
      : typeof layers.summary === 'string'
        ? layers.summary
        : null

  const explain =
    typeof layers.explain === 'string'
      ? layers.explain
      : typeof layers.intermediate === 'string'
        ? layers.intermediate
        : typeof layers.full === 'string'
          ? layers.full
          : null

  if (!overview || !explain) return null

  return {
    overview,
    explain,
    links: parseLinks(layers.links),
  }
}

export function topicFromFirestore(doc: QueryDocumentSnapshot<DocumentData>): Topic | null {
  const data = doc.data()
  const category = typeof data.category === 'string' ? data.category : ''
  const layers = parseLayers(data.layers)

  if (typeof data.title !== 'string' || !isTopicCategory(category) || !layers) {
    return null
  }

  const bucketId =
    typeof data.bucketId === 'string'
      ? data.bucketId
      : CATEGORY_BUCKET[category] ?? bucketIdForTopic(doc.id)

  return {
    id: doc.id,
    title: data.title,
    category,
    bucketId,
    tags: Array.isArray(data.tags) ? data.tags.filter((t): t is string => typeof t === 'string') : [],
    layers,
  }
}

export function topicToFirestore(topic: Topic, order: number) {
  return {
    title: topic.title,
    category: topic.category,
    bucketId: topic.bucketId,
    tags: topic.tags,
    layers: topic.layers,
    order,
    published: true,
  }
}
