import React, { useState, useEffect } from 'react';
import { StorageService } from './services/storage';
import { Navbar, ActiveTab } from './components/Navbar';
import { DashboardView } from './components/DashboardView';
import { AIAssistantView } from './components/AIAssistantView';
import { TimetableView } from './components/TimetableView';
import { PlannerView } from './components/PlannerView';
import { ExamPlannerView } from './components/ExamPlannerView';
import { SmartNotesView } from './components/SmartNotesView';
import { FlashcardsView } from './components/FlashcardsView';
import { QuizView } from './components/QuizView';
import { PomodoroView } from './components/PomodoroView';
import { AnalyticsView } from './components/AnalyticsView';
import { AchievementsView } from './components/AchievementsView';
import { FirebaseModal } from './components/FirebaseModal';
import {
  UserProfile,
  HomeworkTask,
  TimetableSlot,
  Exam,
  SmartNote,
  FlashcardDeck,
  Quiz,
  ChatMessage,
  Achievement
} from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [isDark, setIsDark] = useState(true);
  const [showFirebaseModal, setShowFirebaseModal] = useState(false);

  // Core App State
  const [profile, setProfile] = useState<UserProfile>(StorageService.getProfile());
  const [tasks, setTasks] = useState<HomeworkTask[]>(StorageService.getTasks());
  const [timetable, setTimetable] = useState<TimetableSlot[]>(StorageService.getTimetable());
  const [exams, setExams] = useState<Exam[]>(StorageService.getExams());
  const [notes, setNotes] = useState<SmartNote[]>(StorageService.getNotes());
  const [flashcardDecks, setFlashcardDecks] = useState<FlashcardDeck[]>(StorageService.getFlashcards());
  const [quizzes, setQuizzes] = useState<Quiz[]>(StorageService.getQuizzes());
  const [achievements, setAchievements] = useState<Achievement[]>(StorageService.getAchievements());
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'assistant',
      text: 'Hello! I am your **StudyHub AI Tutor**. I can help explain tough concepts, solve math problems, write flashcard decks, and plan your study schedule. How can I help you excel today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  // Apply dark theme class to <html> tag
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // Sync state to local storage persistence
  useEffect(() => {
    StorageService.setProfile(profile);
  }, [profile]);

  useEffect(() => {
    StorageService.setTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    StorageService.setTimetable(timetable);
  }, [timetable]);

  useEffect(() => {
    StorageService.setExams(exams);
  }, [exams]);

  useEffect(() => {
    StorageService.setNotes(notes);
  }, [notes]);

  useEffect(() => {
    StorageService.setFlashcards(flashcardDecks);
  }, [flashcardDecks]);

  useEffect(() => {
    StorageService.setQuizzes(quizzes);
  }, [quizzes]);


  const handleXPEarned = (amount: number) => {
    setProfile((prev) => {
      const newXP = prev.xp + amount;
      const newLevel = Math.floor(newXP / 500) + 1;
      return { ...prev, xp: newXP, level: newLevel };
    });
  };

  const handleToggleTaskStatus = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          const isCompleted = t.status === 'completed';
          if (!isCompleted) handleXPEarned(t.xpValue);
          return { ...t, status: isCompleted ? 'todo' : 'completed' };
        }
        return t;
      })
    );
  };

  const handleQuickAskAI = (prompt: string) => {
    setActiveTab('assistant');
    setChatMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        sender: 'user',
        text: prompt,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const handleAskAIPlan = (examTitle: string, subject: string, topics: string[]) => {
    setActiveTab('assistant');
    const prompt = `Help me build a 3-day high-efficiency review schedule for my ${subject} exam: "${examTitle}". Topics: ${topics.join(', ')}.`;
    setChatMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        sender: 'user',
        text: prompt,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const handleAddDeckFromNote = (deck: FlashcardDeck) => {
    setFlashcardDecks((prev) => [deck, ...prev]);
    setActiveTab('flashcards');
  };

  const handleStudySessionComplete = (minutes: number) => {
    handleXPEarned(minutes * 5);
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 pb-12">
      {/* Liquid Glass Background Accents */}
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-indigo-500/10 dark:bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500/10 dark:bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />

      {/* Floating Apple Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        profile={profile}
        toggleTheme={() => setIsDark(!isDark)}
        isDark={isDark}
        onOpenCloudSync={() => setShowFirebaseModal(true)}
      />

      {/* View Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {activeTab === 'dashboard' && (
          <DashboardView
            profile={profile}
            tasks={tasks}
            exams={exams}
            notes={notes}
            setActiveTab={setActiveTab}
            onToggleTaskStatus={handleToggleTaskStatus}
            onQuickAskAI={handleQuickAskAI}
          />
        )}

        {activeTab === 'assistant' && (
          <AIAssistantView messages={chatMessages} setMessages={setChatMessages} />
        )}

        {activeTab === 'timetable' && (
          <TimetableView slots={timetable} setSlots={setTimetable} />
        )}

        {activeTab === 'planner' && (
          <PlannerView tasks={tasks} setTasks={setTasks} onTaskCompleted={handleXPEarned} />
        )}

        {activeTab === 'exams' && (
          <ExamPlannerView exams={exams} setExams={setExams} onAskAIPlan={handleAskAIPlan} />
        )}

        {activeTab === 'notes' && (
          <SmartNotesView
            notes={notes}
            setNotes={setNotes}
            onGenerateDeckFromNote={handleAddDeckFromNote}
          />
        )}

        {activeTab === 'flashcards' && (
          <FlashcardsView
            decks={flashcardDecks}
            setDecks={setFlashcardDecks}
            onXPEarned={handleXPEarned}
          />
        )}

        {activeTab === 'quizzes' && (
          <QuizView quizzes={quizzes} setQuizzes={setQuizzes} onXPEarned={handleXPEarned} />
        )}

        {activeTab === 'pomodoro' && (
          <PomodoroView onStudySessionComplete={handleStudySessionComplete} />
        )}

        {activeTab === 'analytics' && <AnalyticsView profile={profile} sessions={[]} />}

        {activeTab === 'achievements' && (
          <AchievementsView profile={profile} achievements={achievements} />
        )}
      </main>

      {/* Firebase Cloud Sync Modal */}
      <FirebaseModal
        isOpen={showFirebaseModal}
        onClose={() => setShowFirebaseModal(false)}
        cloudSyncEnabled={profile.cloudSyncEnabled}
        onToggleCloudSync={() =>
          setProfile((prev) => ({ ...prev, cloudSyncEnabled: !prev.cloudSyncEnabled }))
        }
      />
    </div>
  );
}
