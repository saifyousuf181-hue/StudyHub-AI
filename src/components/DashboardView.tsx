import React from 'react';
import {
  Sparkles,
  Flame,
  Clock,
  BookOpen,
  CheckCircle2,
  Calendar,
  ArrowRight,
  TrendingUp,
  Target,
  Zap,
  GraduationCap,
  Play
} from 'lucide-react';
import { UserProfile, HomeworkTask, Exam, SmartNote } from '../types';
import { ActiveTab } from './Navbar';

interface DashboardViewProps {
  profile: UserProfile;
  tasks: HomeworkTask[];
  exams: Exam[];
  notes: SmartNote[];
  setActiveTab: (tab: ActiveTab) => void;
  onToggleTaskStatus: (taskId: string) => void;
  onQuickAskAI: (prompt: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  profile,
  tasks,
  exams,
  notes,
  setActiveTab,
  onToggleTaskStatus,
  onQuickAskAI
}) => {
  const [quickPrompt, setQuickPrompt] = React.useState('');

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const pendingTasks = tasks.filter((t) => t.status !== 'completed');
  const urgentTask = pendingTasks[0];
  const nextExam = exams[0];

  const handlePromptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickPrompt.trim()) return;
    onQuickAskAI(quickPrompt);
    setQuickPrompt('');
  };

  const currentLevelXpStart = (profile.level - 1) * 500;
  const nextLevelXpEnd = profile.level * 500;
  const levelProgressPct = Math.min(
    100,
    Math.max(0, ((profile.xp - currentLevelXpStart) / (nextLevelXpEnd - currentLevelXpStart)) * 100)
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Banner & Apple Liquid Glass Header */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-indigo-500/10 dark:bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-purple-500/10 dark:bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-300 text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              <span>StudyHub AI Student Command Center</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {getGreeting()}, <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">{profile.name}</span>
            </h1>
            <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl">
              "Continuous effort—not strength or intelligence—is the key to unlocking your potential."
            </p>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <button
              onClick={() => setActiveTab('pomodoro')}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm shadow-lg shadow-indigo-500/25 transition-all hover:scale-105"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Start 25m Focus Block</span>
            </button>
            <button
              onClick={() => setActiveTab('assistant')}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-3 rounded-2xl glass-card text-slate-700 dark:text-slate-200 text-sm font-medium hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-all"
            >
              <Sparkles className="w-4 h-4 text-purple-500" />
              <span>Ask AI</span>
            </button>
          </div>
        </div>

        {/* Quick AI Search Bar */}
        <form onSubmit={handlePromptSubmit} className="mt-6 relative z-10">
          <div className="relative flex items-center">
            <Sparkles className="w-5 h-5 absolute left-4 text-indigo-500" />
            <input
              type="text"
              value={quickPrompt}
              onChange={(e) => setQuickPrompt(e.target.value)}
              placeholder="Ask StudyHub AI: 'Summarize binary search trees', 'Explain integration by parts'..."
              className="w-full pl-12 pr-28 py-3.5 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 shadow-inner"
            />
            <button
              type="submit"
              className="absolute right-2 px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-sm transition-all"
            >
              Ask AI
            </button>
          </div>
        </form>
      </div>

      {/* 4 Core Metric Glass Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Streak Card */}
        <div className="glass-card rounded-2xl p-4 sm:p-5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Study Streak</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
              <Flame className="w-5 h-5 fill-amber-500" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">{profile.streakDays}</span>
            <span className="text-xs font-medium text-amber-600 dark:text-amber-400">Days Active</span>
          </div>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">Personal Best: 14 Days</p>
        </div>

        {/* Level & XP Card */}
        <div className="glass-card rounded-2xl p-4 sm:p-5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Level & XP</span>
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-500">
              <Zap className="w-5 h-5 fill-indigo-500" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Lvl {profile.level}</span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{profile.xp} XP</span>
          </div>
          <div className="mt-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div className="bg-indigo-500 h-1.5 rounded-full transition-all duration-500" style={{ width: `${levelProgressPct}%` }} />
          </div>
        </div>

        {/* Pending Homework Card */}
        <div className="glass-card rounded-2xl p-4 sm:p-5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Pending Tasks</span>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-500">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">{pendingTasks.length}</span>
            <span className="text-xs font-medium text-purple-600 dark:text-purple-400">Tasks Due</span>
          </div>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 truncate">
            {urgentTask ? `Next: ${urgentTask.title}` : 'All tasks completed!'}
          </p>
        </div>

        {/* Upcoming Exams Card */}
        <div className="glass-card rounded-2xl p-4 sm:p-5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Upcoming Exam</span>
            <div className="p-2 rounded-xl bg-pink-500/10 text-pink-500">
              <GraduationCap className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">{exams.length}</span>
            <span className="text-xs font-medium text-pink-600 dark:text-pink-400">Scheduled</span>
          </div>
          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400 truncate">
            {nextExam ? `${nextExam.subject} (${nextExam.date})` : 'No upcoming exams'}
          </p>
        </div>
      </div>

      {/* Main Grid: Homework Tasks & Exam Syllabus */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Homework Planner Section */}
        <div className="lg:col-span-2 glass-panel rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-500">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Priority Homework Planner</h2>
            </div>
            <button
              onClick={() => setActiveTab('planner')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {tasks.slice(0, 4).map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 hover:border-indigo-500/30 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <button
                    onClick={() => onToggleTaskStatus(task.id)}
                    className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                      task.status === 'completed'
                        ? 'bg-emerald-500 border-emerald-500 text-white'
                        : 'border-slate-300 dark:border-slate-700 hover:border-indigo-500'
                    }`}
                  >
                    {task.status === 'completed' && <CheckCircle2 className="w-4 h-4" />}
                  </button>
                  <div className="min-w-0">
                    <h3
                      className={`text-sm font-semibold truncate ${
                        task.status === 'completed'
                          ? 'line-through text-slate-400 dark:text-slate-500'
                          : 'text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {task.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-indigo-600 dark:text-indigo-400">{task.subject}</span>
                      <span>•</span>
                      <span>Due {task.dueDate}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                      task.priority === 'high'
                        ? 'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20'
                        : task.priority === 'medium'
                        ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20'
                        : 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border border-slate-500/20'
                    }`}
                  >
                    {task.priority}
                  </span>
                  <span className="text-xs font-bold text-indigo-500">+{task.xpValue} XP</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Exam Focus Spotlight */}
        <div className="glass-panel rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-pink-500/10 text-pink-500">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Exam Syllabus Tracker</h2>
            </div>
            <button
              onClick={() => setActiveTab('exams')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
            >
              <span>Planner</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {nextExam ? (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 border border-indigo-500/20">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                  {nextExam.subject}
                </span>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-0.5">{nextExam.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Exam Date: {nextExam.date}</span>
                </p>
              </div>

              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Top Review Topics</h4>
                {nextExam.topics.map((tp) => (
                  <div key={tp.id} className="space-y-1">
                    <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                      <span>{tp.name}</span>
                      <span className="font-bold text-indigo-500">{tp.confidence}% Mastery</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                      <div
                        className={`h-1.5 rounded-full ${
                          tp.confidence >= 80 ? 'bg-emerald-500' : tp.confidence >= 60 ? 'bg-amber-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${tp.confidence}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-500">No active exams scheduled.</p>
          )}
        </div>
      </div>

      {/* Smart Notes & AI Summaries Row */}
      <div className="glass-panel rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-500">
              <BookOpen className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent Smart Notes & AI Summaries</h2>
          </div>
          <button
            onClick={() => setActiveTab('notes')}
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
          >
            <span>Notes Hub</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {notes.slice(0, 2).map((note) => (
            <div
              key={note.id}
              className="p-4 rounded-2xl bg-white/60 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800/80 space-y-2 hover:border-purple-500/30 transition-all cursor-pointer"
              onClick={() => setActiveTab('notes')}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-purple-600 dark:text-purple-400">{note.subject}</span>
                <span className="text-[10px] text-slate-400">{new Date(note.updatedAt).toLocaleDateString()}</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{note.title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">{note.summary || note.content}</p>
              <div className="flex flex-wrap gap-1 pt-1">
                {note.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md bg-slate-200/60 dark:bg-slate-800/60 text-[10px] text-slate-600 dark:text-slate-400 font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
