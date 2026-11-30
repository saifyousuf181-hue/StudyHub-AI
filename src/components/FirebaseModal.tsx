import React from 'react';
import { Cloud, CloudCheck, ShieldCheck, Database, Lock, X } from 'lucide-react';

interface FirebaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  cloudSyncEnabled: boolean;
  onToggleCloudSync: () => void;
}

export const FirebaseModal: React.FC<FirebaseModalProps> = ({
  isOpen,
  onClose,
  cloudSyncEnabled,
  onToggleCloudSync
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-5 shadow-2xl border border-white/20 relative">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-500">
            <Cloud className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">Cloud Data & Firebase Sync</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Firebase Authentication & Firestore Persistence Strategy
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl glass-card space-y-3 border-l-4 border-l-indigo-500">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
              <Database className="w-4 h-4 text-indigo-500" /> Storage Engine Status
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                cloudSyncEnabled
                  ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                  : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
              }`}
            >
              {cloudSyncEnabled ? 'Firestore Sync Active' : 'Local Persistence Active'}
            </span>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            By default, StudyHub AI persists all your notes, flashcards, exams, timetable slots, and XP rewards instantly in high-speed local browser state.
          </p>
        </div>

        <div className="space-y-3 text-xs">
          <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-900/60">
            <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white">Firebase Auth Security</h4>
              <p className="text-slate-500">Secures your study data with granular security rules.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-100 dark:bg-slate-900/60">
            <CloudCheck className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white">Cross-Device Synchronization</h4>
              <p className="text-slate-500">Seamlessly syncs flashcards and schedule between mobile PWA & desktop.</p>
            </div>
          </div>
        </div>

        <div className="pt-2 flex justify-between items-center">
          <button
            onClick={onToggleCloudSync}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold shadow-md transition-all ${
              cloudSyncEnabled
                ? 'bg-amber-600 hover:bg-amber-500 text-white'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white'
            }`}
          >
            {cloudSyncEnabled ? 'Switch to Local Storage' : 'Enable Firestore Cloud Sync'}
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
