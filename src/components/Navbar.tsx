import React from 'react';
import {
  LayoutDashboard,
  Sparkles,
  Calendar,
  CheckSquare,
  GraduationCap,
  FileText,
  Layers,
  HelpCircle,
  Timer,
  BarChart2,
  Trophy,
  Flame,
  Sun,
  Moon,
  Cloud,
  CloudCheck,
  Zap
} from 'lucide-react';
import { UserProfile } from '../types';

export type ActiveTab =
  | 'dashboard'
  | 'assistant'
  | 'timetable'
  | 'planner'
  | 'exams'
  | 'notes'
  | 'flashcards'
  | 'quizzes'
  | 'pomodoro'
  | 'analytics'
  | 'achievements';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  profile: UserProfile;
  toggleTheme: () => void;
  isDark: boolean;
  onOpenCloudSync: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  profile,
  toggleTheme,
  isDark,
  onOpenCloudSync
}) => {
  const navItems: { id: ActiveTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'assistant', label: 'AI Mentor', icon: Sparkles },
    { id: 'timetable', label: 'Timetable', icon: Calendar },
    { id: 'planner', label: 'Planner', icon: CheckSquare },
    { id: 'exams', label: 'Exams', icon: GraduationCap },
    { id: 'notes', label: 'Notes', icon: FileText },
    { id: 'flashcards', label: 'Flashcards', icon: Layers },
    { id: 'quizzes', label: 'AI Quizzes', icon: HelpCircle },
    { id: 'pomodoro', label: 'Pomodoro', icon: Timer },
    { id: 'analytics', label: 'Analytics', icon: BarChart2 },
    { id: 'achievements', label: 'Rewards', icon: Trophy },
  ];

  return (
    <header className="sticky top-3 z-50 px-3 sm:px-6 mb-6">
      <div className="max-w-7xl mx-auto glass-nav rounded-2xl p-2.5 sm:p-3 shadow-xl flex items-center justify-between gap-2">
        {/* Logo & Brand */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-0.5 shadow-md group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-indigo-300 animate-pulse" />
              </div>
            </div>
            <div className="hidden md:block">
              <h1 className="font-semibold text-base tracking-tight text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                StudyHub <span className="text-xs font-bold px-1.5 py-0.5 rounded-md bg-indigo-500/10 dark:bg-indigo-400/20 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20">AI</span>
              </h1>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 -mt-0.5">TKS Prompt to Product</p>
            </div>
          </button>
        </div>

        {/* Floating Tab Navigation (Scrollable on small screens) */}
        <nav className="flex items-center gap-1 overflow-x-auto no-scrollbar max-w-[50vw] sm:max-w-none px-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20 scale-[1.02]'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
                <span className="hidden lg:inline">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Stats & Actions */}
        <div className="flex items-center gap-2">
          {/* Streak Pill */}
          <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs font-bold" title="Daily Study Streak">
            <Flame className="w-4 h-4 fill-amber-500 text-amber-500 animate-bounce" />
            <span>{profile.streakDays}d</span>
          </div>

          {/* Level Badge */}
          <button
            onClick={() => setActiveTab('achievements')}
            className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-indigo-500/10 dark:bg-indigo-400/20 border border-indigo-500/20 text-indigo-600 dark:text-indigo-300 text-xs font-bold hover:scale-105 transition-transform"
            title="Study Level & XP"
          >
            <Zap className="w-3.5 h-3.5 fill-indigo-500 text-indigo-500" />
            <span>Lvl {profile.level}</span>
          </button>

          {/* Cloud Sync Toggle */}
          <button
            onClick={onOpenCloudSync}
            className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-800/60 transition-colors"
            title="Cloud Sync / Firebase"
          >
            {profile.cloudSyncEnabled ? (
              <CloudCheck className="w-4 h-4 text-emerald-500" />
            ) : (
              <Cloud className="w-4 h-4" />
            )}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-800/60 transition-colors"
            title="Toggle Light/Dark Theme"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>
        </div>
      </div>
    </header>
  );
};
