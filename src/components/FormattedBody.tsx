import { splitBodyParagraphs } from '../lib/formatBodyText'

interface FormattedBodyProps {
  text: string
  variant: 'overview' | 'explain'
}

export function FormattedBody({ text, variant }: FormattedBodyProps) {
  const isOverview = variant === 'overview'
  const hasExplicitParagraphs = text.includes('\n\n')
  const sentencesPerParagraph = isOverview ? 2 : hasExplicitParagraphs ? 99 : 2
  const paragraphs = splitBodyParagraphs(text, sentencesPerParagraph)

  return (
    <div
      className={
        isOverview
          ? 'space-y-3.5 text-[14px] leading-[1.72] tracking-[0.01em]'
          : 'space-y-4 text-[16px] leading-[1.78] tracking-[0.005em] sm:text-[17px] sm:leading-[1.8]'
      }
    >
      {paragraphs.map((paragraph, index) => (
        <p
          key={index}
          className={
            isOverview
              ? index === 0
                ? 'text-[var(--color-text)]'
                : 'text-[var(--color-text-muted)]'
              : index === 0
                ? 'font-medium text-[var(--color-text)]'
                : 'text-[var(--color-text)]/92'
          }
        >
          {paragraph}
        </p>
      ))}
    </div>
  )
}
