import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { submitContentFeedback } from '../lib/contentFeedback'
import {
  CONTENT_ISSUE_TYPES,
  type ContentHelpfulRating,
  type ContentIssueType,
} from '../types/contentFeedback'
import { DEPTH_LABELS, type DepthLevel, type Topic } from '../types/topic'

interface ContentFeedbackSheetProps {
  open: boolean
  topic: Topic | null
  depth: DepthLevel
  usingFirebase: boolean
  uid: string | null
  onClose: () => void
}

export function ContentFeedbackSheet({
  open,
  topic,
  depth,
  usingFirebase,
  uid,
  onClose,
}: ContentFeedbackSheetProps) {
  const [helpful, setHelpful] = useState<ContentHelpfulRating | null>(null)
  const [issueType, setIssueType] = useState<ContentIssueType>('inaccurate')
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function resetForm() {
    setHelpful(null)
    setIssueType('inaccurate')
    setComment('')
    setSubmitting(false)
    setSubmitted(false)
    setError(null)
  }

  function handleClose() {
    resetForm()
    onClose()
  }

  async function handleSubmit() {
    if (!topic) return

    setSubmitting(true)
    setError(null)

    try {
      await submitContentFeedback(
        {
          topicId: topic.id,
          topicTitle: topic.title,
          bucketId: topic.bucketId,
          category: topic.category,
          depth,
          issueType,
          helpful,
          comment,
        },
        { usingFirebase, uid },
      )
      setSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send feedback')
    } finally {
      setSubmitting(false)
    }
  }

  if (!topic) return null

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close feedback"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-[2px]"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Content feedback"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="fixed inset-x-0 bottom-0 z-[70] max-h-[88dvh] overflow-y-auto rounded-t-2xl border border-[var(--color-border)] bg-[var(--color-surface-card)] shadow-2xl"
            style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}
          >
            <div className="flex justify-center pt-3">
              <span className="h-1 w-10 rounded-full bg-[var(--color-border)]" />
            </div>

            <div className="px-4 pb-4 pt-3">
              {submitted ? (
                <div className="py-6 text-center">
                  <p className="text-lg font-semibold">Thanks for the feedback</p>
                  <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                    We use reports like this to improve topic content — especially AI-generated
                    drafts that need a human review.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 w-full rounded-xl bg-[var(--color-accent)] py-3 text-sm font-semibold text-white"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-lg font-semibold">Flag content for improvement</h2>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                    {topic.title} · {DEPTH_LABELS[depth]} layer
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-muted)]">
                    Content may be AI-assisted. Your report helps us fix inaccuracies and improve
                    clarity.
                  </p>

                  <div className="mt-4">
                    <p className="text-xs font-medium text-[var(--color-text)]">
                      Was this content helpful?
                    </p>
                    <div className="mt-2 flex gap-2">
                      <RatingChip
                        label="Helpful"
                        selected={helpful === 'helpful'}
                        onClick={() => setHelpful('helpful')}
                      />
                      <RatingChip
                        label="Needs improvement"
                        selected={helpful === 'needs_improvement'}
                        onClick={() => setHelpful('needs_improvement')}
                      />
                    </div>
                  </div>

                  <label className="mt-4 block">
                    <span className="text-xs font-medium text-[var(--color-text)]">
                      What needs fixing? <span className="text-[var(--color-depth-3)]">*</span>
                    </span>
                    <select
                      value={issueType}
                      onChange={(event) => setIssueType(event.target.value as ContentIssueType)}
                      className="mt-1.5 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3 py-2.5 text-sm outline-none focus:border-[var(--color-accent-muted)]"
                    >
                      {CONTENT_ISSUE_TYPES.map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="mt-4 block">
                    <span className="text-xs font-medium text-[var(--color-text)]">
                      Additional details (optional)
                    </span>
                    <textarea
                      value={comment}
                      onChange={(event) => setComment(event.target.value)}
                      placeholder="What was wrong or missing? Be specific if you can."
                      rows={3}
                      maxLength={500}
                      className="mt-1.5 w-full resize-none rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3 py-2.5 text-sm outline-none placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent-muted)]"
                    />
                    <span className="mt-1 block text-right text-[10px] text-[var(--color-text-muted)]">
                      {comment.length}/500
                    </span>
                  </label>

                  {error && (
                    <p className="mt-3 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                      {error}
                    </p>
                  )}

                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={handleClose}
                      className="flex-1 rounded-xl border border-[var(--color-border)] py-3 text-sm font-medium text-[var(--color-text-muted)]"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleSubmit()}
                      disabled={submitting}
                      className="flex-1 rounded-xl bg-[var(--color-accent)] py-3 text-sm font-semibold text-white disabled:opacity-60"
                    >
                      {submitting ? 'Sending…' : 'Submit feedback'}
                    </button>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function RatingChip({
  label,
  selected,
  onClick,
}: {
  label: string
  selected: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
        selected
          ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/15 text-[var(--color-accent)]'
          : 'border-[var(--color-border)] bg-[var(--color-surface-raised)] text-[var(--color-text-muted)]'
      }`}
    >
      {label}
    </button>
  )
}
