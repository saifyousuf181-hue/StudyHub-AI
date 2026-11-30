export type Priority = 'low' | 'medium' | 'high';
export type TaskStatus = 'todo' | 'in_progress' | 'completed';

export interface HomeworkTask {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  priority: Priority;
  status: TaskStatus;
  notes?: string;
  estimatedHours: number;
  xpValue: number;
  createdAt: string;
}

export interface TimetableSlot {
  id: string;
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  startTime: string; // e.g., "09:00"
  endTime: string;   // e.g., "10:30"
  subject: string;
  room?: string;
  teacher?: string;
  color: string;
}

export interface ExamTopic {
  id: string;
  name: string;
  confidence: number; // 0 to 100
  completed: boolean;
}

export interface Exam {
  id: string;
  subject: string;
  title: string;
  date: string; // YYYY-MM-DD
  importance: 'low' | 'medium' | 'high';
  topics: ExamTopic[];
  notes?: string;
}

export interface SmartNote {
  id: string;
  title: string;
  subject: string;
  content: string;
  tags: string[];
  summary?: string;
  keyTakeaways?: string[];
  actionItems?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  masteryLevel: number; // 0 (new) to 3 (mastered)
}

export interface FlashcardDeck {
  id: string;
  title: string;
  subject: string;
  description: string;
  cards: Flashcard[];
  lastStudied?: string;
  color: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  subject: string;
  questions: QuizQuestion[];
  userScore?: number;
  completed: boolean;
  completedAt?: string;
}

export interface StudySession {
  id: string;
  date: string; // YYYY-MM-DD
  durationMinutes: number;
  subject: string;
  mode: 'pomodoro' | 'free_study' | 'quiz' | 'flashcards';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string;
  unlockedAt?: string;
  progress: number;
  maxProgress: number;
  category: 'streak' | 'hours' | 'notes' | 'quizzes' | 'tasks';
  xp: number;
}

export interface UserProfile {
  name: string;
  avatar: string;
  level: number;
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  dailyGoalMinutes: number;
  preferredTheme: 'light' | 'dark' | 'system';
  soundEnabled: boolean;
  cloudSyncEnabled: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  subjectContext?: string;
}
