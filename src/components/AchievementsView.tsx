import React from 'react';
import { Trophy, Zap, Flame, CheckCircle2, Lock, Star, Award } from 'lucide-react';
import { Achievement, UserProfile } from '../types';

interface AchievementsViewProps {
  profile: UserProfile;
  achievements: Achievement[];
}

export const AchievementsView: React.FC<AchievementsViewProps> = ({ profile, achievements }) => {
  const currentLevelXpStart = (profile.level - 1) * 500;
  const nextLevelXpEnd = profile.level * 500;
  const levelProgressPct = Math.min(
    100,
    Math.max(0, ((profile.xp - currentLevelXpStart) / (nextLevelXpEnd - currentLevelXpStart)) * 100)
  );

  return (
    <div className="space-y-6 animate-fadeIn max-w-5xl mx-auto">
      {/* Header & Level Progress Banner */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-3xl bg-gradient-to-tr from-amber-500 via-orange-500 to-red-500 p-0.5 shadow-xl flex items-center justify-center">
              <div className="w-full h-full bg-slate-900 rounded-[22px] flex items-center justify-center">
                <Trophy className="w-7 h-7 text-amber-400" />
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white">Gamified Rewards & Achievements</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Earn XP by completing assignments, studying with flashcards, and maintaining daily streaks
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 font-extrabold text-sm">
            <Flame className="w-5 h-5 fill-amber-500 text-amber-500" />
            <span>{profile.streakDays} Day Streak</span>
          </div>
        </div>

        {/* Level XP Bar */}
        <div className="p-5 rounded-2xl bg-slate-900/80 text-white space-y-2 border border-slate-800">
          <div className="flex justify-between items-center text-xs font-bold">
            <span className="flex items-center gap-1.5 text-amber-400">
              <Zap className="w-4 h-4 fill-amber-400" /> Level {profile.level} Scholar
            </span>
            <span>
              {profile.xp} / {nextLevelXpEnd} XP
            </span>
          </div>

          <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
              style={{ width: `${levelProgressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {achievements.map((ach) => {
          const isUnlocked = !!ach.unlockedAt;
          return (
            <div
              key={ach.id}
              className={`glass-card rounded-3xl p-5 space-y-3 relative overflow-hidden border-2 ${
                isUnlocked
                  ? 'border-amber-500/40 bg-amber-500/5'
                  : 'border-transparent opacity-60 grayscale hover:grayscale-0'
              }`}
            >
              <div className="flex items-center justify-between">
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-md ${
                    isUnlocked ? 'bg-amber-500/20 text-amber-500' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'
                  }`}
                >
                  <Trophy className="w-6 h-6" />
                </div>

                {isUnlocked ? (
                  <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[10px] font-extrabold uppercase">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Unlocked
                  </span>
                ) : (
                  <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-500/10 text-slate-400 text-[10px] font-bold">
                    <Lock className="w-3.5 h-3.5" /> Locked
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{ach.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{ach.description}</p>
              </div>

              <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-200/60 dark:border-slate-800/60">
                <span className="font-bold text-indigo-500">+{ach.xp} XP</span>
                {ach.unlockedAt && <span className="text-[10px] text-slate-400">{ach.unlockedAt.split('T')[0]}</span>}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
