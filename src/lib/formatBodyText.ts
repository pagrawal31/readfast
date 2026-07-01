/** Split body copy into readable paragraphs for card display. */
export function splitBodyParagraphs(text: string, sentencesPerParagraph = 2): string[] {
  const trimmed = text.trim()
  if (!trimmed) return []

  const explicit = trimmed
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean)

  if (explicit.length > 1) return explicit

  const sentences =
    trimmed.match(/[^.!?…]+[.!?…]+(?:\s+|$)|[^.!?…]+$/g)?.map((s) => s.trim()).filter(Boolean) ??
    [trimmed]

  if (sentences.length <= sentencesPerParagraph) return [trimmed]

  const paragraphs: string[] = []
  for (let i = 0; i < sentences.length; i += sentencesPerParagraph) {
    paragraphs.push(sentences.slice(i, i + sentencesPerParagraph).join(' '))
  }
  return paragraphs
}
