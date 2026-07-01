export type TopicCategory =
  | 'System Design'
  | 'DSA'
  | 'JavaScript'
  | 'Databases'
  | 'Networking'
  | 'APIs'
  | 'Security'
  | 'Dev Tools'
  | 'AI'
  | 'AI Basics'

export type DepthLevel = 0 | 1 | 2

export type ExternalLinkType = 'youtube' | 'article' | 'docs'

export interface ExternalLink {
  title: string
  url: string
  type: ExternalLinkType
}

export interface TopicLayers {
  /** ~200-word feed card — shown by default */
  overview: string
  /** ~400-word deeper explanation — first swipe right; use \\n\\n between paragraphs */
  explain: string
  /** Curated external resources — second swipe right */
  links: ExternalLink[]
}

export interface Topic {
  id: string
  title: string
  category: TopicCategory
  bucketId: string
  tags: string[]
  layers: TopicLayers
}

export const DEPTH_LABELS = ['Overview', 'Explain', 'Deep dive'] as const
