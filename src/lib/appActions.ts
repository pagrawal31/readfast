import { Capacitor } from '@capacitor/core'
import { Share } from '@capacitor/share'
import {
  APP_NAME,
  FEEDBACK_EMAIL,
  FEEDBACK_SUBJECT,
  PLAY_STORE_MARKET_URL,
  PLAY_STORE_URL,
  PRIVACY_POLICY_URL,
  SHARE_TEXT,
} from './appConfig'
import { splitBodyParagraphs } from './formatBodyText'
import type { Topic } from '../types/topic'

function openUrl(url: string) {
  window.open(url, '_blank', 'noopener,noreferrer')
}

export async function shareApp(): Promise<void> {
  const payload = {
    title: APP_NAME,
    text: SHARE_TEXT,
    url: PLAY_STORE_URL,
    dialogTitle: `Share ${APP_NAME}`,
  }

  if (Capacitor.isNativePlatform()) {
    await Share.share(payload)
    return
  }

  if (navigator.share) {
    await navigator.share(payload)
    return
  }

  const text = `${SHARE_TEXT}\n${PLAY_STORE_URL}`
  await navigator.clipboard.writeText(text)
}

export function openFeedback(options?: { email?: string }): void {
  const lines = [`\n\n---\nApp: ${APP_NAME}\nPlatform: ${Capacitor.getPlatform()}\n`]
  if (options?.email) {
    lines.push(`Signed in as: ${options.email}\n`)
  }
  const body = encodeURIComponent(lines.join(''))
  openUrl(`mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent(FEEDBACK_SUBJECT)}&body=${body}`)
}

export function openAppRating(): void {
  if (Capacitor.getPlatform() === 'android') {
    openUrl(PLAY_STORE_MARKET_URL)
    return
  }
  openUrl(PLAY_STORE_URL)
}

export function openPrivacyPolicy(): void {
  openUrl(PRIVACY_POLICY_URL)
}

function buildTopicShareText(topic: Topic): string {
  const excerpt = splitBodyParagraphs(topic.layers.overview, 2)[0] ?? topic.layers.overview
  const trimmed =
    excerpt.length > 280 ? `${excerpt.slice(0, 277).trimEnd()}…` : excerpt

  return [
    `${topic.title} — ${topic.category}`,
    '',
    trimmed,
    '',
    `Get the full topic in ${APP_NAME}:`,
    PLAY_STORE_URL,
  ].join('\n')
}

export async function shareTopic(topic: Topic): Promise<void> {
  const text = buildTopicShareText(topic)
  const payload = {
    title: `${topic.title} · ${APP_NAME}`,
    text,
    url: PLAY_STORE_URL,
    dialogTitle: `Share ${topic.title}`,
  }

  if (Capacitor.isNativePlatform()) {
    await Share.share(payload)
    return
  }

  if (navigator.share) {
    await navigator.share(payload)
    return
  }

  await navigator.clipboard.writeText(text)
}
