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

export function openFeedback(): void {
  const body = encodeURIComponent(
    `\n\n---\nApp: ${APP_NAME}\nPlatform: ${Capacitor.getPlatform()}\n`,
  )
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
