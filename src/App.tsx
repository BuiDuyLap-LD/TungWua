import { useEffect, useState } from 'react';
import { User } from '@supabase/supabase-js';
import { BookOpen, Brain, Flame, Home, Map, PenTool, Sparkles, Trophy, User as UserIcon } from 'lucide-react';
import { LESSONS, STAGES, VOCAB_BANK } from './core/data/curriculum';
import { isSupabaseConfigured, supabase } from './core/api/supabase';
import {
  AuthUserMeta,
  fetchCurriculum,
  loadCloudProgress,
  syncCloudProgress
} from './core/api/dataService';
import { LoginScreen } from './features/auth/LoginScreen';
import { AppTab, HomeView } from './features/home/HomeView';
import { AiChatbotWidget } from './features/chatbot/AiChatbotWidget';
import { LearningPath } from './features/learning/LearningPath';
import { LessonEngine } from './features/learning/LessonEngine';
import { OnboardingModal } from './features/profile/OnboardingModal';
import { ToneGuideModal } from './features/learning/ToneGuideModal';
import { SrsReviewView } from './features/review/SrsReviewView';
import { HanziLabView } from './features/hanzi/HanziLabView';
import { AwardsView } from './features/awards/AwardsView';
import { ProfileView } from './features/profile/ProfileView';
import { HskLevel, LearningGoalId, Lesson, Stage, UserProgress, VocabItem } from './core/types/curriculum';
import {
  getDefaultProgress,
  getDueSrsVocabIds,
  getTodayDateString,
  loadProgress,
  resetProgress,
  saveProgress,
  updateSrsCard
} from './core/utils/srs';

function toAuthMeta(user: User | null): AuthUserMeta | null {
  if (!user) return null;
  const meta = user.user_metadata ?? {};
  return {
    id: user.id,
    email: user.email ?? null,
    displayName: (meta.full_name as string) || (meta.name as string) || null,
    avatarUrl: (meta.avatar_url as string) || (meta.picture as string) || null
  };
}

export function App() {
  const [stages, setStages] = useState<Stage[]>(STAGES);
  const [lessons, setLessons] = useState<Lesson[]>(LESSONS);
  const [vocabBank, setVocabBank] = useState<Record<string, VocabItem>>(VOCAB_BANK);
  const [dataSource, setDataSource] = useState<'local' | 'supabase'>('local');

  const [authUser, setAuthUser] = useState<AuthUserMeta | null>(null);
  const [authChecking, setAuthChecking] = useState<boolean>(isSupabaseConfigured);
  const [authError, setAuthError] = useState<string | null>(null);

  const [progress, setProgress] = useState<UserProgress>(() => loadProgress(null));
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [toneGuideOpen, setToneGuideOpen] = useState(false);

  // Load curriculum from Supabase (with automatic local fallback)
  useEffect(() => {
    fetchCurriculum().then((bundle) => {
      setStages(bundle.stages);
      setLessons(bundle.lessons);
      setVocabBank(bundle.vocabBank);
      setDataSource(bundle.source);
    });
  }, []);

  // Listen to Supabase Auth state & handle PKCE OAuth callback securely
  useEffect(() => {
    if (!supabase) {
      setAuthChecking(false);
      return;
    }

    // Parse any OAuth error returned in URL query/hash and clean URL
    const params = new URLSearchParams(window.location.search);
    const errDesc = params.get('error_description') || params.get('error');
    if (errDesc) {
      setAuthError(errDesc);
      window.history.replaceState({}, document.title, window.location.pathname);
    }

    const hydrateUser = async (user: User | null) => {
      const meta = toAuthMeta(user);
      setAuthUser(meta);

      if (meta) {
        // Scope local cache strictly to this authenticated userId
        const userLocal = loadProgress(meta.id);
        const merged = await loadCloudProgress(meta.id, userLocal);
        setProgress(merged);
        saveProgress(merged, meta.id);
        await syncCloudProgress(meta.id, merged, meta);

        // Clean PKCE ?code= from URL after session exchange
        if (window.location.search.includes('code=')) {
          window.history.replaceState({}, document.title, window.location.pathname);
        }
      } else {
        setProgress(getDefaultProgress());
      }
      setAuthChecking(false);
    };

    supabase.auth.getSession().then(({ data }) => {
      hydrateUser(data.session?.user ?? null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      hydrateUser(session?.user ?? null);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  // Persist progress scoped by userId locally and to Supabase when signed in
  useEffect(() => {
    if (authChecking) return;
    if (isSupabaseConfigured && !authUser) return;

    const uid = authUser?.id ?? null;
    saveProgress(progress, uid);
    if (authUser) {
      syncCloudProgress(authUser.id, progress, authUser);
    }
  }, [progress, authUser, authChecking]);

  // 1. Session verification splash (prevents flashing login screen)
  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#FFFDF9] flex flex-col items-center justify-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF6B4A] to-[#E63E21] flex items-center justify-center text-white font-hanzi text-2xl font-black shadow-md animate-pulse">
          语
        </div>
        <p className="text-xs font-bold text-[#6E655C]">Đang xác thực phiên đăng nhập...</p>
      </div>
    );
  }

  // 2. Mandatory Google Auth Gate when Supabase is configured
  if (isSupabaseConfigured && !authUser) {
    return <LoginScreen initialError={authError} />;
  }

  const dueCount = getDueSrsVocabIds(progress.srsCards).length;

  const handleCompleteOnboarding = (
    targetHskLevel: HskLevel,
    learningGoal: LearningGoalId,
    dailyGoalMinutes: 5 | 10 | 15,
    showPinyin: boolean
  ) => {
    setProgress((prev) => ({
      ...prev,
      onboarded: true,
      targetHskLevel,
      learningGoal,
      dailyGoalMinutes,
      showPinyin
    }));
  };

  const handleCompleteLesson = (lesson: Lesson) => {
    const today = getTodayDateString();
    setProgress((prev) => {
      const alreadyCompleted = prev.completedLessonIds.includes(lesson.id);
      const isNewDay = prev.lastActiveDate !== today;
      const nextStreak = isNewDay ? prev.streakDays + 1 : Math.max(1, prev.streakDays);

      const nextCards = { ...prev.srsCards };
      for (const vid of lesson.vocabIds) {
        if (!nextCards[vid]) {
          nextCards[vid] = {
            vocabId: vid,
            box: 1,
            lastReviewedAt: Date.now(),
            nextReviewAt: Date.now() + 4 * 60 * 60 * 1000,
            correctCount: 0
          };
        }
      }

      return {
        ...prev,
        xp: prev.xp + lesson.xpReward,
        streakDays: nextStreak,
        lastActiveDate: today,
        todayMinutes: prev.todayMinutes + lesson.durationMinutes,
        completedLessonIds: alreadyCompleted
          ? prev.completedLessonIds
          : [...prev.completedLessonIds, lesson.id],
        srsCards: nextCards
      };
    });
  };

  const handleReviewCard = (vocabId: string, remembered: boolean) => {
    const today = getTodayDateString();
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + (remembered ? 5 : 0),
      lastActiveDate: today,
      streakDays: prev.lastActiveDate !== today ? prev.streakDays + 1 : Math.max(1, prev.streakDays),
      srsCards: updateSrsCard(prev.srsCards, vocabId, remembered)
    }));
  };

  const handleAwardXp = (xpEarned: number) => {
    if (xpEarned <= 0) return;
    const today = getTodayDateString();
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + xpEarned,
      lastActiveDate: today,
      streakDays: prev.lastActiveDate !== today ? prev.streakDays + 1 : Math.max(1, prev.streakDays)
    }));
  };

  const navItems: { id: AppTab; label: string; icon: typeof Map; badge?: number }[] = [
    { id: 'home', label: 'Trang chủ', icon: Home },
    { id: 'learn', label: 'Lộ trình', icon: Map },
    { id: 'review', label: 'Ôn tập', icon: Brain, badge: dueCount > 0 ? dueCount : undefined },
    { id: 'hanzi', label: 'Luyện viết', icon: PenTool },
    { id: 'awards', label: 'Thành tích', icon: Trophy },
    { id: 'profile', label: 'Hồ sơ', icon: UserIcon }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9]">
      {/* Top App Bar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[#EFE9E0]">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 text-left hover:opacity-90 transition"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF6B4A] to-[#E63E21] flex items-center justify-center text-white font-hanzi font-black text-lg shadow-sm">
              语
            </div>
            <div>
              <span className="font-extrabold text-base text-[#1E1B18] tracking-tight">
                HánNgữGo
              </span>
              <span className="hidden sm:inline-block ml-2 text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FF5A36]/10 text-[#FF5A36]">
                Tiếng Trung Đời Sống
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                    active
                      ? 'bg-[#FF5A36]/12 text-[#FF5A36]'
                      : 'text-[#5C534A] hover:bg-[#FAF6F0]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                  {item.badge && (
                    <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-[#FF5A36] text-white text-[10px]">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Status Pills */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setProgress((p) => ({ ...p, showPinyin: !p.showPinyin }))}
              className={`hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition ${
                progress.showPinyin
                  ? 'border-[#0F9D7A]/30 bg-[#0F9D7A]/8 text-[#0F9D7A]'
                  : 'border-[#EFE9E0] bg-[#FAF6F0] text-[#6E655C]'
              }`}
              title="Bật/Tắt phiên âm Pinyin"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Pinyin: {progress.showPinyin ? 'Bật' : 'Tắt'}
            </button>

            <div className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#FF5A36]/10 text-[#FF5A36] text-xs font-extrabold">
              <Flame className="w-4 h-4 fill-current" />
              {progress.streakDays}
            </div>

            <div className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#FFB800]/15 text-[#B45309] text-xs font-extrabold">
              <Sparkles className="w-4 h-4" />
              {progress.xp}
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 pt-5 pb-24 md:pb-10">
        {activeTab === 'home' && (
          <HomeView
            authUser={authUser}
            stages={stages}
            lessons={lessons}
            vocabBank={vocabBank}
            progress={progress}
            onNavigate={(tab) => setActiveTab(tab)}
            onStartLesson={(lesson) => setActiveLesson(lesson)}
            onOpenToneGuide={() => setToneGuideOpen(true)}
          />
        )}
        {activeTab === 'learn' && (
          <LearningPath
            stages={stages}
            lessons={lessons}
            progress={progress}
            onStartLesson={(lesson) => setActiveLesson(lesson)}
            onOpenToneGuide={() => setToneGuideOpen(true)}
          />
        )}
        {activeTab === 'review' && (
          <SrsReviewView
            vocabBank={vocabBank}
            progress={progress}
            onReviewCard={handleReviewCard}
            onAwardXp={handleAwardXp}
          />
        )}
        {activeTab === 'hanzi' && <HanziLabView vocabBank={vocabBank} />}
        {activeTab === 'awards' && (
          <AwardsView
            totalLessons={lessons.length}
            authUser={authUser}
            progress={progress}
            onUpdateSettings={(patch) => setProgress((prev) => ({ ...prev, ...patch }))}
          />
        )}
        {activeTab === 'profile' && (
          <ProfileView
            dataSource={dataSource}
            authUser={authUser}
            progress={progress}
            onUpdateSettings={(patch) => setProgress((prev) => ({ ...prev, ...patch }))}
            onReset={() => setProgress(resetProgress(authUser?.id ?? null))}
          />
        )}
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Điều hướng chính"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#EFE9E0] px-2 py-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] flex items-center justify-around gap-1"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`relative flex-1 min-h-[48px] flex flex-col items-center justify-center gap-0.5 px-1 py-1.5 rounded-2xl transition ${
                active
                  ? 'bg-[#FF5A36]/12 text-[#FF5A36]'
                  : 'text-[#6B6259] hover:bg-[#FAF6F0]'
              }`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span className="text-[10px] font-bold">{item.label}</span>
              {item.badge && (
                <span className="absolute top-1 right-1.5 px-1.5 rounded-full bg-[#FF5A36] text-white text-[9px] font-bold">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Modals & Overlays */}
      {!progress.onboarded && <OnboardingModal onComplete={handleCompleteOnboarding} />}

      <ToneGuideModal isOpen={toneGuideOpen} onClose={() => setToneGuideOpen(false)} />

      {activeLesson && (
        <LessonEngine
          lesson={activeLesson}
          vocabBank={vocabBank}
          showPinyin={progress.showPinyin}
          onClose={() => setActiveLesson(null)}
          onCompleteLesson={handleCompleteLesson}
        />
      )}

      {!activeLesson && (
        <AiChatbotWidget stages={stages} lessons={lessons} vocabBank={vocabBank} />
      )}
    </div>
  );
}

export default App;
