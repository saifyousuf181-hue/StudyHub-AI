import React, { useState, useEffect, useRef } from 'react';
import { Timer, Play, Pause, RotateCcw, Volume2, VolumeX, Sparkles, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PomodoroViewProps {
  onStudySessionComplete: (minutes: number) => void;
}

export const PomodoroView: React.FC<PomodoroViewProps> = ({ onStudySessionComplete }) => {
  const [timerMode, setTimerMode] = useState<'work' | 'shortBreak' | 'longBreak'>('work');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [ambientSound, setAmbientSound] = useState<'none' | 'rain' | 'binaural'>('none');
  const [volume, setVolume] = useState(0.5);

  const audioContextRef = useRef<AudioContext | null>(null);
  const noiseNodeRef = useRef<AudioNode | null>(null);

  const modeDurations = {
    work: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    } else if (isRunning && timeLeft === 0) {
      setIsRunning(false);
      stopAmbientSound();
      if (timerMode === 'work') {
        onStudySessionComplete(25);
        confetti({ particleCount: 80, spread: 80, origin: { y: 0.6 } });
      }
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const handleSwitchMode = (mode: 'work' | 'shortBreak' | 'longBreak') => {
    setTimerMode(mode);
    setTimeLeft(modeDurations[mode]);
    setIsRunning(false);
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(modeDurations[timerMode]);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Web Audio Ambient Synthesizer
  const toggleAmbientSound = (sound: 'rain' | 'binaural') => {
    if (ambientSound === sound) {
      setAmbientSound('none');
      stopAmbientSound();
      return;
    }

    setAmbientSound(sound);
    startAmbientSound(sound);
  };


  const startAmbientSound = (sound: 'rain' | 'binaural') => {
    stopAmbientSound();
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioContextRef.current = ctx;

      if (sound === 'rain') {
        const bufferSize = ctx.sampleRate * 2;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        const gain = ctx.createGain();
        gain.gain.value = volume * 0.15;

        noise.connect(gain);
        gain.connect(ctx.destination);
        noise.start();
        noiseNodeRef.current = noise;
      } else if (sound === 'binaural') {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        osc1.frequency.value = 200; // Left ear base frequency
        osc2.frequency.value = 210; // Right ear (10Hz Alpha Waves)

        const gain = ctx.createGain();
        gain.gain.value = volume * 0.1;

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);

        osc1.start();
        osc2.start();
        noiseNodeRef.current = osc1;
      }
    } catch (e) {
      console.error(e);
    }
  };

  const stopAmbientSound = () => {
    if (noiseNodeRef.current) {
      try {
        (noiseNodeRef.current as any).stop?.();
      } catch (e) {}
      noiseNodeRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
  };

  const totalSecs = modeDurations[timerMode];
  const progressPct = ((totalSecs - timeLeft) / totalSecs) * 100;
  const strokeDashoffset = 565 - (565 * progressPct) / 100;

  return (
    <div className="space-y-6 animate-fadeIn max-w-3xl mx-auto">
      {/* Header */}
      <div className="glass-panel rounded-3xl p-6 text-center space-y-2">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center justify-center gap-2">
          <Timer className="w-6 h-6 text-indigo-500" />
          Focus Station & Pomodoro Timer
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Enhance concentration with structured focus blocks & ambient acoustics
        </p>
      </div>

      {/* Main Focus Center */}
      <div className="glass-panel rounded-3xl p-8 sm:p-12 text-center space-y-8 relative overflow-hidden">
        {/* Mode Selector Tabs */}
        <div className="inline-flex items-center p-1.5 rounded-2xl glass-card gap-1">
          <button
            onClick={() => handleSwitchMode('work')}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
              timerMode === 'work' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            25m Focus
          </button>
          <button
            onClick={() => handleSwitchMode('shortBreak')}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
              timerMode === 'shortBreak' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            5m Short Break
          </button>
          <button
            onClick={() => handleSwitchMode('longBreak')}
            className={`px-5 py-2 rounded-xl text-xs font-bold transition-all ${
              timerMode === 'longBreak' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            15m Long Break
          </button>
        </div>

        {/* Circular Progress Ring */}
        <div className="relative w-64 h-64 sm:w-72 sm:h-72 mx-auto flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="50%" cy="50%" r="90" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="8" fill="transparent" />
            <circle
              cx="50%"
              cy="50%"
              r="90"
              className="stroke-indigo-500 transition-all duration-1000 ease-linear"
              strokeWidth="8"
              strokeDasharray="565"
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-4xl sm:text-5xl font-black font-mono tracking-tight text-slate-900 dark:text-white">
              {formatTime(timeLeft)}
            </span>
            <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-500 mt-2">
              {timerMode === 'work' ? 'Focus Session' : 'Rest & Recharge'}
            </span>
          </div>
        </div>

        {/* Play / Pause Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={resetTimer}
            className="p-3 rounded-2xl glass-card text-slate-500 hover:text-slate-900 dark:hover:text-white transition-all hover:scale-105"
            title="Reset Timer"
          >
            <RotateCcw className="w-5 h-5" />
          </button>

          <button
            onClick={toggleTimer}
            className="px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-base font-bold shadow-xl shadow-indigo-500/25 transition-all hover:scale-105 flex items-center gap-2"
          >
            {isRunning ? (
              <>
                <Pause className="w-5 h-5 fill-white" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-white" />
                <span>Start Session</span>
              </>
            )}
          </button>
        </div>

        {/* Ambient Acoustics Audio Generator */}
        <div className="pt-6 border-t border-slate-200/60 dark:border-slate-800/60 space-y-3">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Background Focus Soundscapes
          </span>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => toggleAmbientSound('rain')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                ambientSound === 'rain'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'glass-card text-slate-600 dark:text-slate-300'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Soft White Rain</span>
            </button>

            <button
              onClick={() => toggleAmbientSound('binaural')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                ambientSound === 'binaural'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'glass-card text-slate-600 dark:text-slate-300'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Alpha Binaural Beats</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
