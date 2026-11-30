import {
  HomeworkTask,
  TimetableSlot,
  Exam,
  SmartNote,
  FlashcardDeck,
  Quiz,
  StudySession,
  Achievement,
  UserProfile,
  ChatMessage
} from '../types';

const STORAGE_KEYS = {
  PROFILE: 'studyhub_profile',
  TASKS: 'studyhub_tasks',
  TIMETABLE: 'studyhub_timetable',
  EXAMS: 'studyhub_exams',
  NOTES: 'studyhub_notes',
  FLASHCARDS: 'studyhub_flashcards',
  QUIZZES: 'studyhub_quizzes',
  SESSIONS: 'studyhub_sessions',
  ACHIEVEMENTS: 'studyhub_achievements',
  CHAT_MESSAGES: 'studyhub_chat'
};

export const INITIAL_PROFILE: UserProfile = {
  name: 'Alex Rivera',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
  level: 4,
  xp: 1850,
  streakDays: 7,
  lastActiveDate: new Date().toISOString().split('T')[0],
  dailyGoalMinutes: 120,
  preferredTheme: 'light',
  soundEnabled: true,
  cloudSyncEnabled: false,
};

export const INITIAL_TASKS: HomeworkTask[] = [
  {
    id: 't1',
    title: 'Calculus Problem Set #5 - Integration Techniques',
    subject: 'Mathematics',
    dueDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    priority: 'high',
    status: 'in_progress',
    notes: 'Focus on Integration by Parts and Trigonometric Substitution (Problems 12-25)',
    estimatedHours: 2.5,
    xpValue: 150,
    createdAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: 't2',
    title: 'Physics Lab Report - Pendulum Harmonic Motion',
    subject: 'Physics',
    dueDate: new Date(Date.now() + 86400000 * 4).toISOString().split('T')[0],
    priority: 'medium',
    status: 'todo',
    notes: 'Include error analysis graph and uncertainty formulas',
    estimatedHours: 3.0,
    xpValue: 200,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: 't3',
    title: 'Computer Science: Binary Search Tree Implementation',
    subject: 'Computer Science',
    dueDate: new Date(Date.now() + 86400000 * 1).toISOString().split('T')[0],
    priority: 'high',
    status: 'in_progress',
    notes: 'Implement balance check method and recursive deletion in TypeScript',
    estimatedHours: 2.0,
    xpValue: 180,
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString()
  },
  {
    id: 't4',
    title: 'Read Chapter 4: Neural Networks Basics',
    subject: 'AI & Data Science',
    dueDate: new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0],
    priority: 'low',
    status: 'todo',
    notes: 'Highlight loss functions and backpropagation math',
    estimatedHours: 1.5,
    xpValue: 100,
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString()
  },
  {
    id: 't5',
    title: 'Chemistry Literature Review Summary',
    subject: 'Chemistry',
    dueDate: new Date(Date.now() - 86400000).toISOString().split('T')[0],
    priority: 'medium',
    status: 'completed',
    notes: 'Summarized 3 journal papers on organic catalysts',
    estimatedHours: 2.0,
    xpValue: 120,
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString()
  }
];

export const INITIAL_TIMETABLE: TimetableSlot[] = [
  { id: 'tt1', day: 'Mon', startTime: '09:00', endTime: '10:30', subject: 'Mathematics', room: 'Hall 102', teacher: 'Dr. Evans', color: '#3B82F6' },
  { id: 'tt2', day: 'Mon', startTime: '11:00', endTime: '12:30', subject: 'Computer Science', room: 'Lab B', teacher: 'Prof. Turing', color: '#10B981' },
  { id: 'tt3', day: 'Tue', startTime: '10:00', endTime: '11:30', subject: 'Physics', room: 'Sci 204', teacher: 'Dr. Feynman', color: '#8B5CF6' },
  { id: 'tt4', day: 'Tue', startTime: '13:00', endTime: '14:30', subject: 'AI & Data Science', room: 'Tech 101', teacher: 'Dr. Ng', color: '#EC4899' },
  { id: 'tt5', day: 'Wed', startTime: '09:00', endTime: '10:30', subject: 'Mathematics', room: 'Hall 102', teacher: 'Dr. Evans', color: '#3B82F6' },
  { id: 'tt6', day: 'Wed', startTime: '14:00', endTime: '15:30', subject: 'Chemistry', room: 'Lab C', teacher: 'Prof. Curie', color: '#F59E0B' },
  { id: 'tt7', day: 'Thu', startTime: '11:00', endTime: '12:30', subject: 'Computer Science', room: 'Lab B', teacher: 'Prof. Turing', color: '#10B981' },
  { id: 'tt8', day: 'Fri', startTime: '10:00', endTime: '11:30', subject: 'Physics Lab', room: 'Sci 204', teacher: 'Dr. Feynman', color: '#8B5CF6' },
];

export const INITIAL_EXAMS: Exam[] = [
  {
    id: 'e1',
    subject: 'Computer Science',
    title: 'Data Structures & Algorithms Midterm',
    date: new Date(Date.now() + 86400000 * 6).toISOString().split('T')[0],
    importance: 'high',
    notes: 'Covers Trees, Graphs, Hash Tables, Big-O notation and Dynamic Programming.',
    topics: [
      { id: 'tp1', name: 'Binary Trees & Traversals', confidence: 90, completed: true },
      { id: 'tp2', name: 'Graph Search (BFS & DFS)', confidence: 85, completed: true },
      { id: 'tp3', name: 'Dijkstra & Shortest Path', confidence: 60, completed: false },
      { id: 'tp4', name: 'Dynamic Programming Memoization', confidence: 45, completed: false },
    ]
  },
  {
    id: 'e2',
    subject: 'Mathematics',
    title: 'Multivariable Calculus Exam #2',
    date: new Date(Date.now() + 86400000 * 12).toISOString().split('T')[0],
    importance: 'high',
    notes: 'Focus on Double/Triple Integrals, Stokes Theorem, and Divergence Theorem.',
    topics: [
      { id: 'tp5', name: 'Partial Derivatives & Gradients', confidence: 80, completed: true },
      { id: 'tp6', name: 'Double Integrals in Polar Coordinates', confidence: 70, completed: false },
      { id: 'tp7', name: 'Line Integrals & Vector Fields', confidence: 50, completed: false },
    ]
  },
  {
    id: 'e3',
    subject: 'Physics',
    title: 'Electromagnetism & Circuits Quiz',
    date: new Date(Date.now() + 86400000 * 18).toISOString().split('T')[0],
    importance: 'medium',
    notes: 'Gauss Law, Electric Potential, Capacitors, and Kirchhoff Laws.',
    topics: [
      { id: 'tp8', name: 'Electric Charge & Coulombs Law', confidence: 95, completed: true },
      { id: 'tp9', name: 'Capacitors in Series & Parallel', confidence: 75, completed: false },
    ]
  }
];

export const INITIAL_NOTES: SmartNote[] = [
  {
    id: 'n1',
    title: 'Convolutional Neural Networks (CNN) Overview',
    subject: 'AI & Data Science',
    content: `Convolutional Neural Networks (CNNs) are specialized deep neural networks designed primarily for spatial data like images.

Key Architectures:
1. Convolution Layer: Applies kernels/filters over input feature maps to capture spatial hierarchies (edges, textures, shapes).
2. Activation Layer (ReLU): Introduces non-linearity, thresholding values at zero.
3. Pooling Layer (Max Pooling / Average Pooling): Reduces dimensionality, controls overfitting, and grants translation invariance.
4. Fully Connected (FC) Layer: Flattened feature maps connected to output classes for final softmax classification.

Hyperparameters to Tune:
- Filter size (e.g., 3x3, 5x5)
- Stride (step size of filter slide)
- Padding ('same' vs 'valid')
- Learning rate and Dropout rate (0.2 - 0.5)`,
    tags: ['AI', 'DeepLearning', 'CNN', 'Vision'],
    summary: 'CNNs use convolutional layers, ReLU activations, pooling, and fully connected layers to extract spatial features from images while preserving grid-like topologies.',
    keyTakeaways: [
      'Convolution filters extract localized edge and texture patterns.',
      'Pooling layers downsample feature dimensions while keeping dominant features.',
      'ReLU provides non-linear thresholding essential for complex pattern learning.'
    ],
    actionItems: [
      'Practice building a simple PyTorch CNN on MNIST dataset',
      'Review vanishing gradient problem in deep architectures'
    ],
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: 'n2',
    title: 'Time Complexity & Big-O Notation Cheatsheet',
    subject: 'Computer Science',
    content: `Big-O notation describes the asymptotic upper bound of algorithm execution time relative to input size N.

Common Complexity Classes:
- O(1) Constant Time: Direct array index lookup, hash table lookup (average case).
- O(log N) Logarithmic Time: Binary Search, Balanced BST lookup.
- O(N) Linear Time: Unsorted array linear search, tree traversal.
- O(N log N) Linearithmic: Merge Sort, Quick Sort (average case), Heap Sort.
- O(N^2) Quadratic: Bubble Sort, Insertion Sort, Nested loops over N.
- O(2^N) Exponential: Recursive Fibonacci without memoization, Subset generation.`,
    tags: ['CS', 'Algorithms', 'BigO', 'DataStructures'],
    summary: 'Essential guide to evaluating algorithm runtime limits from O(1) constant time to O(2^N) exponential complexity.',
    keyTakeaways: [
      'Binary Search runs in O(log N) by halving search space every iteration.',
      'Merge Sort guarantees O(N log N) worst-case performance.',
      'Hash table operations are O(1) average but degrade to O(N) on high collisions.'
    ],
    actionItems: [
      'Solve 3 LC Medium problems on Binary Search',
      'Benchmark Hash Map vs Tree Map in TypeScript'
    ],
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 2).toISOString()
  }
];

export const INITIAL_FLASHCARDS: FlashcardDeck[] = [
  {
    id: 'fc1',
    title: 'Core Data Structures Concepts',
    subject: 'Computer Science',
    description: 'Essential flashcards covering Binary Trees, Hash Tables, Heaps, and Graphs.',
    color: '#10B981',
    lastStudied: new Date(Date.now() - 86400000).toISOString(),
    cards: [
      { id: 'c1', front: 'What is the average time complexity of searching in a Hash Table?', back: 'O(1) constant time due to direct hash indexing.', masteryLevel: 3 },
      { id: 'c2', front: 'Difference between BFS and DFS in Graph Traversal?', back: 'BFS uses a Queue (Level-by-Level traversal), whereas DFS uses a Stack/Recursion (explores deep path first).', masteryLevel: 2 },
      { id: 'c3', front: 'What is a Min-Heap invariant property?', back: 'Every parent node is less than or equal to its child nodes, placing the minimum element at the root.', masteryLevel: 1 },
      { id: 'c4', front: 'What makes a Binary Search Tree (BST) balanced?', back: 'The height difference between left and right subtrees for every node is at most 1 (e.g. AVL, Red-Black Trees).', masteryLevel: 0 }
    ]
  },
  {
    id: 'fc2',
    title: 'Calculus Formulas & Derivatives',
    subject: 'Mathematics',
    description: 'Quick recall of common differentiation rules, integration identities, and series expansions.',
    color: '#3B82F6',
    lastStudied: new Date(Date.now() - 86400000 * 3).toISOString(),
    cards: [
      { id: 'c5', front: 'Derivative of ln(x)?', back: '1 / x (for x > 0)', masteryLevel: 3 },
      { id: 'c6', front: 'Integration by Parts formula?', back: '∫ u dv = u·v - ∫ v du', masteryLevel: 2 },
      { id: 'c7', front: 'Derivative of tan(x)?', back: 'sec²(x)', masteryLevel: 1 },
      { id: 'c8', front: 'What is the Taylor Series expansion centered at a?', back: 'f(x) = ∑ [f^(n)(a) / n!] · (x - a)^n', masteryLevel: 0 }
    ]
  }
];

export const INITIAL_QUIZZES: Quiz[] = [
  {
    id: 'q1',
    title: 'Machine Learning & AI Foundations Quiz',
    subject: 'AI & Data Science',
    completed: true,
    userScore: 90,
    completedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    questions: [
      {
        id: 'q1_1',
        question: 'Which loss function is most commonly used for binary classification tasks?',
        options: ['Mean Squared Error (MSE)', 'Binary Cross-Entropy (Log Loss)', 'Categorical Hinge Loss', 'Huber Loss'],
        correctAnswerIndex: 1,
        explanation: 'Binary Cross-Entropy measures the performance of a classification model whose output is a probability value between 0 and 1.'
      },
      {
        id: 'q1_2',
        question: 'What is the primary purpose of Dropout in a Deep Neural Network?',
        options: ['Accelerate training speed', 'Prevent overfitting by randomly deactivating neurons', 'Increase model parameters', 'Ensure zero loss'],
        correctAnswerIndex: 1,
        explanation: 'Dropout forces a neural network to learn redundant representations rather than relying excessively on specific individual neurons.'
      },
      {
        id: 'q1_3',
        question: 'What does the Learning Rate parameter control in Gradient Descent?',
        options: ['The batch size of training samples', 'The step size toward the minimum of the loss function', 'The total number of epochs', 'The activation threshold'],
        correctAnswerIndex: 1,
        explanation: 'Learning rate scales the magnitude of parameter updates in the direction opposite to the gradient vector.'
      }
    ]
  }
];

export const INITIAL_SESSIONS: StudySession[] = [
  { id: 's1', date: new Date(Date.now() - 86400000 * 6).toISOString().split('T')[0], durationMinutes: 120, subject: 'Mathematics', mode: 'pomodoro' },
  { id: 's2', date: new Date(Date.now() - 86400000 * 5).toISOString().split('T')[0], durationMinutes: 90, subject: 'Computer Science', mode: 'free_study' },
  { id: 's3', date: new Date(Date.now() - 86400000 * 4).toISOString().split('T')[0], durationMinutes: 150, subject: 'Physics', mode: 'pomodoro' },
  { id: 's4', date: new Date(Date.now() - 86400000 * 3).toISOString().split('T')[0], durationMinutes: 110, subject: 'AI & Data Science', mode: 'quiz' },
  { id: 's5', date: new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0], durationMinutes: 130, subject: 'Mathematics', mode: 'flashcards' },
  { id: 's6', date: new Date(Date.now() - 86400000 * 1).toISOString().split('T')[0], durationMinutes: 140, subject: 'Computer Science', mode: 'pomodoro' },
  { id: 's7', date: new Date().toISOString().split('T')[0], durationMinutes: 75, subject: 'Physics', mode: 'pomodoro' },
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  { id: 'a1', title: '7-Day Study Streak', description: 'Maintained a active study routine every day for 1 week', iconName: 'Flame', progress: 7, maxProgress: 7, unlockedAt: new Date().toISOString(), category: 'streak', xp: 250 },
  { id: 'a2', title: 'Focus Master', description: 'Logged over 10 hours of focused Pomodoro sessions', iconName: 'Timer', progress: 13, maxProgress: 10, unlockedAt: new Date(Date.now() - 86400000).toISOString(), category: 'hours', xp: 300 },
  { id: 'a3', title: 'Smart Summarizer', description: 'Created or AI-summarized 5 smart notes', iconName: 'BookOpen', progress: 2, maxProgress: 5, category: 'notes', xp: 150 },
  { id: 'a4', title: 'Quiz Whiz', description: 'Scored 80%+ on 3 AI-generated practice quizzes', iconName: 'Award', progress: 1, maxProgress: 3, category: 'quizzes', xp: 200 },
  { id: 'a5', title: 'Task Crusher', description: 'Completed 10 homework assignments or tasks', iconName: 'CheckCircle2', progress: 6, maxProgress: 10, category: 'tasks', xp: 200 },
];

// Helper functions for Local Storage persistence with auto-fallback
function getItem<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function setItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event('studyhub_storage_updated'));
  } catch (e) {
    console.error('Storage set failed', e);
  }
}

export const StorageManager = {
  getProfile: (): UserProfile => getItem(STORAGE_KEYS.PROFILE, INITIAL_PROFILE),
  setProfile: (profile: UserProfile): void => setItem(STORAGE_KEYS.PROFILE, profile),

  getTasks: (): HomeworkTask[] => getItem(STORAGE_KEYS.TASKS, INITIAL_TASKS),
  setTasks: (tasks: HomeworkTask[]): void => setItem(STORAGE_KEYS.TASKS, tasks),

  getTimetable: (): TimetableSlot[] => getItem(STORAGE_KEYS.TIMETABLE, INITIAL_TIMETABLE),
  setTimetable: (slots: TimetableSlot[]): void => setItem(STORAGE_KEYS.TIMETABLE, slots),

  getExams: (): Exam[] => getItem(STORAGE_KEYS.EXAMS, INITIAL_EXAMS),
  setExams: (exams: Exam[]): void => setItem(STORAGE_KEYS.EXAMS, exams),

  getNotes: (): SmartNote[] => getItem(STORAGE_KEYS.NOTES, INITIAL_NOTES),
  setNotes: (notes: SmartNote[]): void => setItem(STORAGE_KEYS.NOTES, notes),

  getFlashcards: (): FlashcardDeck[] => getItem(STORAGE_KEYS.FLASHCARDS, INITIAL_FLASHCARDS),
  setFlashcards: (decks: FlashcardDeck[]): void => setItem(STORAGE_KEYS.FLASHCARDS, decks),

  getQuizzes: (): Quiz[] => getItem(STORAGE_KEYS.QUIZZES, INITIAL_QUIZZES),
  setQuizzes: (quizzes: Quiz[]): void => setItem(STORAGE_KEYS.QUIZZES, quizzes),

  getSessions: (): StudySession[] => getItem(STORAGE_KEYS.SESSIONS, INITIAL_SESSIONS),
  setSessions: (sessions: StudySession[]): void => setItem(STORAGE_KEYS.SESSIONS, sessions),

  getAchievements: (): Achievement[] => getItem(STORAGE_KEYS.ACHIEVEMENTS, INITIAL_ACHIEVEMENTS),
  setAchievements: (achievements: Achievement[]): void => setItem(STORAGE_KEYS.ACHIEVEMENTS, achievements),

  getChatMessages: (): ChatMessage[] => getItem(STORAGE_KEYS.CHAT_MESSAGES, [
    {
      id: 'm0',
      sender: 'assistant',
      text: 'Hello Alex! I am your StudyHub AI Assistant. I can help you summarize lecture notes, generate practice quizzes, break down complex concepts, or structure your midterm review schedule. What subject are we focusing on today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]),
  setChatMessages: (msgs: ChatMessage[]): void => setItem(STORAGE_KEYS.CHAT_MESSAGES, msgs),

  addXP: (amount: number): { newLevel: number; newXP: number; leveledUp: boolean } => {
    const profile = StorageManager.getProfile();
    const newXP = profile.xp + amount;
    const currentLevel = profile.level;
    const newLevel = Math.floor(newXP / 500) + 1;
    const leveledUp = newLevel > currentLevel;

    const updatedProfile = {
      ...profile,
      xp: newXP,
      level: newLevel
    };
    StorageManager.setProfile(updatedProfile);
    return { newLevel, newXP, leveledUp };
  }
};

export const StorageService = StorageManager;

