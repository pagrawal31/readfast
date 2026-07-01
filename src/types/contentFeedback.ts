export const CONTENT_ISSUE_TYPES = [
  { id: 'inaccurate', label: 'Inaccurate or wrong' },
  { id: 'hard_to_understand', label: 'Hard to understand' },
  { id: 'too_long', label: 'Too long / wordy' },
  { id: 'too_short', label: 'Too short / missing detail' },
  { id: 'outdated', label: 'Outdated information' },
  { id: 'bad_links', label: 'Broken or poor links' },
  { id: 'formatting', label: 'Formatting / readability' },
  { id: 'other', label: 'Other' },
] as const

export type ContentIssueType = (typeof CONTENT_ISSUE_TYPES)[number]['id']

export type ContentHelpfulRating = 'helpful' | 'needs_improvement'

export interface ContentFeedbackPayload {
  topicId: string
  topicTitle: string
  bucketId: string
  category: string
  depth: 0 | 1 | 2
  issueType: ContentIssueType
  helpful: ContentHelpfulRating | null
  comment: string
}
