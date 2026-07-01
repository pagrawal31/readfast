import { useCallback, useEffect, useMemo, useState } from 'react'
import { useFirebase } from './context/FirebaseProvider'
import { useBuckets } from './hooks/useBuckets'
import { useTopicsFeed } from './hooks/useTopicsFeed'
import { useUserData } from './hooks/useUserData'
import { useUserPreferences } from './hooks/useUserPreferences'
import { rankFeedTopics } from './lib/feedRanking'
import { shareTopic } from './lib/appActions'
import {
  hasSeenOnboarding,
  loadTopBarVisible,
  markOnboardingSeen,
  persistTopBarVisible,
} from './lib/storage'
import { AppMenuSheet } from './components/AppMenuSheet'
import { AccountSheet } from './components/AccountSheet'
import { BottomTabBar, type AppTab } from './components/BottomTabBar'
import { CollapsibleTopBar } from './components/CollapsibleTopBar'
import { ErrorScreen } from './components/ErrorScreen'
import { FeedView } from './components/FeedView'
import { InterestPicker } from './components/InterestPicker'
import { LoadingScreen } from './components/LoadingScreen'
import { OnboardingOverlay } from './components/OnboardingOverlay'
import { LikedListView } from './components/LikedListView'
import { SavedListView } from './components/SavedListView'
import { SearchView } from './components/SearchView'
import { SyncBanner } from './components/SyncBanner'
import { ContentFeedbackSheet } from './components/ContentFeedbackSheet'
import type { DepthLevel } from './types/topic'

function ReadfastApp() {
  const { ready: firebaseReady, error: firebaseError, usingFirebase, profile, uid } = useFirebase()
  const { buckets, loading: bucketsLoading } = useBuckets()
  const { topics, loading: topicsLoading, syncStatus } = useTopicsFeed()
  const {
    bucketIds,
    prefsReady,
    needsInterestSelection,
    savePreferences,
  } = useUserPreferences()
  const { savedIds, likedIds, maxDepths, isSaved, isLiked, toggleSave, toggleLike, removeSave, removeLike, recordMaxDepth, userReady } =
    useUserData()

  const [tab, setTab] = useState<AppTab>('feed')
  const [index, setIndex] = useState(0)
  const [currentDepths, setCurrentDepths] = useState<Record<string, DepthLevel>>({})
  const [showOnboarding, setShowOnboarding] = useState(() => !hasSeenOnboarding())
  const [direction, setDirection] = useState(0)
  const [editingInterests, setEditingInterests] = useState(false)
  const [topBarVisible, setTopBarVisible] = useState(loadTopBarVisible)
  const [menuOpen, setMenuOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const [searchJumpTopicId, setSearchJumpTopicId] = useState<string | null>(null)
  const [feedbackOpen, setFeedbackOpen] = useState(false)

  const isSignedIn = profile !== null && !profile.isAnonymous
  const accountMenuLabel = isSignedIn ? 'Account' : 'Sign in (optional)'
  const accountMenuDescription = isSignedIn
    ? profile?.email ?? 'Signed in with Google'
    : 'Sync saves, personalize your feed, send feedback'

  const hideTopBar = useCallback(() => {
    setTopBarVisible(false)
    persistTopBarVisible(false)
  }, [])

  const revealTopBar = useCallback(() => {
    setTopBarVisible(true)
    persistTopBarVisible(true)
  }, [])

  const likedTopics = useMemo(
    () => likedIds.map((id) => topics.find((t) => t.id === id)).filter((t) => t !== undefined),
    [likedIds, topics],
  )

  const feedTopics = useMemo(() => {
    const orderByBucket = Object.fromEntries(buckets.map((b) => [b.id, b.order]))
    const filtered = topics.filter((topic) => bucketIds.includes(topic.bucketId))
    const ranked = rankFeedTopics(filtered, likedTopics, orderByBucket)

    if (!searchJumpTopicId) return ranked

    const jumpTopic = topics.find((item) => item.id === searchJumpTopicId)
    if (!jumpTopic || ranked.some((item) => item.id === searchJumpTopicId)) {
      return ranked
    }

    return [jumpTopic, ...ranked]
  }, [topics, bucketIds, buckets, likedTopics, searchJumpTopicId])

  const bucketNameById = useMemo(
    () => Object.fromEntries(buckets.map((b) => [b.id, b.name])),
    [buckets],
  )

  useEffect(() => {
    setIndex(0)
  }, [bucketIds.join(',')])

  useEffect(() => {
    const currentId = feedTopics[index]?.id
    if (!currentId) return
    const nextIndex = feedTopics.findIndex((item) => item.id === currentId)
    if (nextIndex !== -1 && nextIndex !== index) {
      setIndex(nextIndex)
    }
  }, [feedTopics, index])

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
      if (targetIndex === -1) {
        const exists = topics.some((t) => t.id === topicId)
        if (!exists) return
        setSearchJumpTopicId(topicId)
        setDirection(1)
        setIndex(0)
        setTab('feed')
        return
      }
      setSearchJumpTopicId(null)
      setDirection(targetIndex > safeIndex ? 1 : -1)
      setIndex(targetIndex)
      setTab('feed')
    },
    [feedTopics, safeIndex, topics],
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
          onOpenAccount={() => {
            setMenuOpen(false)
            setAccountOpen(true)
          }}
          accountLabel={usingFirebase ? accountMenuLabel : undefined}
          accountDescription={usingFirebase ? accountMenuDescription : undefined}
          signedInEmail={isSignedIn ? profile?.email : null}
        />
        {usingFirebase && (
          <AccountSheet open={accountOpen} onClose={() => setAccountOpen(false)} />
        )}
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
            isLiked={isLiked(topic.id)}
            showOnboarding={showOnboarding}
            onNext={goNext}
            onPrev={goPrev}
            onDepthChange={setDepth}
            onToggleSave={() => void toggleSave(topic.id)}
            onToggleLike={() => void toggleLike(topic)}
            onShare={() => void shareTopic(topic)}
            onFlagContent={() => setFeedbackOpen(true)}
          />
        ) : tab === 'search' ? (
          <SearchView
            topics={topics}
            bucketIds={bucketIds}
            bucketNameById={bucketNameById}
            usingFirebase={usingFirebase}
            uid={uid}
            onOpenTopic={openTopic}
          />
        ) : tab === 'liked' ? (
          <LikedListView
            topics={likedTopics}
            depths={maxDepths}
            bucketNameById={bucketNameById}
            onOpen={openTopic}
            onUnlike={(id) => void removeLike(id)}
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

      <BottomTabBar
        active={tab}
        likedCount={likedIds.length}
        savedCount={savedIds.length}
        onChange={setTab}
      />

      {showOnboarding && tab === 'feed' && <OnboardingOverlay onDismiss={dismissOnboarding} />}

      <AppMenuSheet
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onEditInterests={() => setEditingInterests(true)}
        onOpenAccount={() => {
          setMenuOpen(false)
          setAccountOpen(true)
        }}
        accountLabel={usingFirebase ? accountMenuLabel : undefined}
        accountDescription={usingFirebase ? accountMenuDescription : undefined}
        signedInEmail={isSignedIn ? profile?.email : null}
      />
      {usingFirebase && <AccountSheet open={accountOpen} onClose={() => setAccountOpen(false)} />}
      <ContentFeedbackSheet
        open={feedbackOpen}
        topic={topic}
        depth={depth}
        usingFirebase={usingFirebase}
        uid={uid}
        onClose={() => setFeedbackOpen(false)}
      />
    </div>
  )
}

export default function App() {
  return <ReadfastApp />
}
