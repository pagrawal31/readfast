import { useCallback, useEffect, useMemo, useState } from 'react'
import { useFirebase } from './context/FirebaseProvider'
import { useBuckets } from './hooks/useBuckets'
import { useTopicsFeed } from './hooks/useTopicsFeed'
import { useUserData } from './hooks/useUserData'
import { useUserPreferences } from './hooks/useUserPreferences'
import {
  hasSeenOnboarding,
  loadTopBarVisible,
  markOnboardingSeen,
  persistTopBarVisible,
} from './lib/storage'
import { AppMenuSheet } from './components/AppMenuSheet'
import { BottomTabBar, type AppTab } from './components/BottomTabBar'
import { CollapsibleTopBar } from './components/CollapsibleTopBar'
import { ErrorScreen } from './components/ErrorScreen'
import { FeedView } from './components/FeedView'
import { InterestPicker } from './components/InterestPicker'
import { LoadingScreen } from './components/LoadingScreen'
import { OnboardingOverlay } from './components/OnboardingOverlay'
import { SavedListView } from './components/SavedListView'
import { SyncBanner } from './components/SyncBanner'
import type { DepthLevel } from './types/topic'

function ReadfastApp() {
  const { ready: firebaseReady, error: firebaseError } = useFirebase()
  const { buckets, loading: bucketsLoading } = useBuckets()
  const { topics, loading: topicsLoading, syncStatus } = useTopicsFeed()
  const {
    bucketIds,
    prefsReady,
    needsInterestSelection,
    savePreferences,
  } = useUserPreferences()
  const { savedIds, maxDepths, isSaved, toggleSave, removeSave, recordMaxDepth, userReady } =
    useUserData()

  const [tab, setTab] = useState<AppTab>('feed')
  const [index, setIndex] = useState(0)
  const [currentDepths, setCurrentDepths] = useState<Record<string, DepthLevel>>({})
  const [showOnboarding, setShowOnboarding] = useState(() => !hasSeenOnboarding())
  const [direction, setDirection] = useState(0)
  const [editingInterests, setEditingInterests] = useState(false)
  const [topBarVisible, setTopBarVisible] = useState(loadTopBarVisible)
  const [menuOpen, setMenuOpen] = useState(false)

  const hideTopBar = useCallback(() => {
    setTopBarVisible(false)
    persistTopBarVisible(false)
  }, [])

  const revealTopBar = useCallback(() => {
    setTopBarVisible(true)
    persistTopBarVisible(true)
  }, [])

  const feedTopics = useMemo(() => {
    const orderByBucket = Object.fromEntries(buckets.map((b) => [b.id, b.order]))
    return topics
      .filter((topic) => bucketIds.includes(topic.bucketId))
      .sort((a, b) => {
        const bucketDiff = (orderByBucket[a.bucketId] ?? 99) - (orderByBucket[b.bucketId] ?? 99)
        if (bucketDiff !== 0) return bucketDiff
        return a.title.localeCompare(b.title)
      })
  }, [topics, bucketIds, buckets])

  const bucketNameById = useMemo(
    () => Object.fromEntries(buckets.map((b) => [b.id, b.name])),
    [buckets],
  )

  useEffect(() => {
    setIndex(0)
  }, [bucketIds.join(',')])

  const safeIndex = feedTopics.length > 0 ? Math.min(index, feedTopics.length - 1) : 0
  const topic = feedTopics[safeIndex]
  const depth = topic ? (currentDepths[topic.id] ?? 0) : 0

  const savedTopics = useMemo(
    () => savedIds.map((id) => topics.find((t) => t.id === id)).filter((t) => t !== undefined),
    [savedIds, topics],
  )

  const goNext = useCallback(() => {
    setDirection(1)
    setIndex((i) => Math.min(i + 1, feedTopics.length - 1))
  }, [feedTopics.length])

  const goPrev = useCallback(() => {
    setDirection(-1)
    setIndex((i) => Math.max(i - 1, 0))
  }, [])

  const setDepth = useCallback(
    (next: DepthLevel) => {
      if (!topic) return
      setCurrentDepths((prev) => ({ ...prev, [topic.id]: next }))
      void recordMaxDepth(topic.id, next)
    },
    [topic, recordMaxDepth],
  )

  const openTopic = useCallback(
    (topicId: string) => {
      const targetIndex = feedTopics.findIndex((t) => t.id === topicId)
      if (targetIndex === -1) return
      setDirection(targetIndex > safeIndex ? 1 : -1)
      setIndex(targetIndex)
      setTab('feed')
    },
    [feedTopics, safeIndex],
  )

  const dismissOnboarding = () => {
    markOnboardingSeen()
    setShowOnboarding(false)
  }

  const handleSaveInterests = async (ids: string[]) => {
    await savePreferences(ids)
    setEditingInterests(false)
    setTab('feed')
    setIndex(0)
  }

  const loading = !firebaseReady || topicsLoading || bucketsLoading || !userReady || !prefsReady

  if (loading) {
    return <LoadingScreen message="Loading…" />
  }

  if (firebaseError) {
    return (
      <ErrorScreen
        title="Connection failed"
        message={`Could not connect to Firebase. ${firebaseError}`}
      />
    )
  }

  if (needsInterestSelection || editingInterests) {
    return (
      <InterestPicker
        buckets={buckets}
        initialSelected={bucketIds}
        title={editingInterests ? 'Edit your interests' : 'Choose your interests'}
        subtitle={
          editingInterests
            ? 'Update which buckets appear in your feed.'
            : 'Pick at least one bucket. Your feed will only show topics from what you select.'
        }
        allowCancel={editingInterests}
        onCancel={() => setEditingInterests(false)}
        onContinue={(ids) => void handleSaveInterests(ids)}
      />
    )
  }

  if (!topic) {
    return (
      <div className="flex h-full flex-col bg-[var(--color-surface)]">
        <CollapsibleTopBar
          visible={topBarVisible}
          onHide={hideTopBar}
          onReveal={revealTopBar}
          onOpenMenu={() => setMenuOpen(true)}
        />
        <ErrorScreen
          title="No topics in your feed"
          message="None of your selected buckets have topics yet, or your interests need updating."
        />
        <AppMenuSheet
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          onEditInterests={() => setEditingInterests(true)}
        />
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col bg-[var(--color-surface)]">
      <CollapsibleTopBar
        visible={topBarVisible}
        onHide={hideTopBar}
        onReveal={revealTopBar}
        onOpenMenu={() => setMenuOpen(true)}
      />
      <SyncBanner status={syncStatus} />

      <div className="flex min-h-0 flex-1 flex-col">
        {tab === 'feed' ? (
          <FeedView
            index={safeIndex}
            total={feedTopics.length}
            direction={direction}
            depth={depth}
            topic={topic}
            bucketName={bucketNameById[topic.bucketId]}
            isSaved={isSaved(topic.id)}
            showOnboarding={showOnboarding}
            onNext={goNext}
            onPrev={goPrev}
            onDepthChange={setDepth}
            onToggleSave={() => void toggleSave(topic.id)}
          />
        ) : (
          <SavedListView
            topics={savedTopics}
            depths={maxDepths}
            bucketNameById={bucketNameById}
            onOpen={openTopic}
            onRemove={(id) => void removeSave(id)}
          />
        )}
      </div>

      <BottomTabBar active={tab} savedCount={savedIds.length} onChange={setTab} />

      {showOnboarding && tab === 'feed' && <OnboardingOverlay onDismiss={dismissOnboarding} />}

      <AppMenuSheet
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onEditInterests={() => setEditingInterests(true)}
      />
    </div>
  )
}

export default function App() {
  return <ReadfastApp />
}
