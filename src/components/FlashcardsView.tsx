import React, { useState } from 'react';
import { Layers, Plus, RotateCw, CheckCircle2, Sparkles, ChevronLeft, ChevronRight, Award, Trash2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { FlashcardDeck, Flashcard } from '../types';
import { GeminiService } from '../services/geminiService';

interface FlashcardsViewProps {
  decks: FlashcardDeck[];
  setDecks: React.Dispatch<React.SetStateAction<FlashcardDeck[]>>;
  onXPEarned: (amount: number) => void;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({ decks, setDecks, onXPEarned }) => {
  const [activeDeckId, setActiveDeckId] = useState<string | null>(null);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showAIGeneratorModal, setShowAIGeneratorModal] = useState(false);

  // AI Deck Generator State
  const [aiTopic, setAiTopic] = useState('');
  const [aiSubject, setAiSubject] = useState('Computer Science');
  const [isGenerating, setIsGenerating] = useState(false);

  const activeDeck = decks.find((d) => d.id === activeDeckId);

  const handleRating = (masteryLevel: number) => {
    if (!activeDeck) return;

    setDecks((prev) =>
      prev.map((d) => {
        if (d.id === activeDeck.id) {
          const updatedCards = d.cards.map((c, idx) =>
            idx === currentCardIndex ? { ...c, masteryLevel } : c
          );
          return { ...d, cards: updatedCards, lastStudied: new Date().toISOString() };
        }
        return d;
      })
    );

    setIsFlipped(false);

    if (currentCardIndex < activeDeck.cards.length - 1) {
      setCurrentCardIndex((prev) => prev + 1);
    } else {
      // Completed Deck!
      onXPEarned(150);
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
    }
  };

  const handleGenerateAIDeck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiTopic.trim() || isGenerating) return;

    setIsGenerating(true);
    try {
      const res = await GeminiService.generateFlashcards(aiTopic, aiSubject, 5);
      const newDeck: FlashcardDeck = {
        id: Date.now().toString(),
        title: res.deckTitle || `${aiTopic} Deck`,
        subject: aiSubject,
        description: `AI-generated flashcards on ${aiTopic}`,
        color: '#10B981',
        lastStudied: new Date().toISOString(),
        cards: res.cards.map((c, idx) => ({
          id: `card_${Date.now()}_${idx}`,
          front: c.front,
          back: c.back,
          masteryLevel: 0
        }))
      };

      setDecks((prev) => [newDeck, ...prev]);
      setActiveDeckId(newDeck.id);
      setCurrentCardIndex(0);
      setIsFlipped(false);
      setShowAIGeneratorModal(false);
      setAiTopic('');
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDeleteDeck = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDecks((prev) => prev.filter((d) => d.id !== id));
    if (activeDeckId === id) setActiveDeckId(null);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="glass-panel rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-6 h-6 text-emerald-500" />
            AI Flashcards & Spaced Repetition
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Master high-yield concepts using 3D glass cards and confidence rating algorithms
          </p>
        </div>

        <button
          onClick={() => setShowAIGeneratorModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-sm font-semibold shadow-md transition-all hover:scale-105"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Generate AI Deck</span>
        </button>
      </div>

      {/* Active Deck Player OR Deck Selection Grid */}
      {activeDeck ? (
        <div className="glass-panel rounded-3xl p-6 sm:p-10 space-y-6 max-w-3xl mx-auto">
          <div className="flex items-center justify-between">
            <button
              onClick={() => {
                setActiveDeckId(null);
                setCurrentCardIndex(0);
                setIsFlipped(false);
              }}
              className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Back to All Decks</span>
            </button>

            <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
              Card {currentCardIndex + 1} of {activeDeck.cards.length}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
            <div
              className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentCardIndex + 1) / activeDeck.cards.length) * 100}%` }}
            />
          </div>

          {/* 3D Glass Card Container */}
          <div className="perspective-1000 my-8">
            <div
              onClick={() => setIsFlipped(!isFlipped)}
              className={`w-full min-h-[280px] sm:min-h-[320px] rounded-3xl glass-card p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-500 transform-style-3d relative shadow-2xl border-2 ${
                isFlipped ? 'rotate-y-180 border-indigo-500/50' : 'border-emerald-500/30'
              }`}
            >
              {!isFlipped ? (
                /* Front Side */
                <div className="space-y-4">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    Question / Term
                  </span>
                  <h2 className="text-lg sm:text-2xl font-bold text-slate-900 dark:text-white leading-relaxed">
                    {activeDeck.cards[currentCardIndex]?.front}
                  </h2>
                  <p className="text-xs text-slate-400 flex items-center justify-center gap-1 pt-4">
                    <RotateCw className="w-3.5 h-3.5 animate-spin-slow" /> Click to reveal answer
                  </p>
                </div>
              ) : (
                /* Back Side (Flipped) */
                <div className="space-y-4 rotate-y-180">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                    Answer / Concept
                  </span>
                  <p className="text-base sm:text-xl font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
                    {activeDeck.cards[currentCardIndex]?.back}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Mastery Rating Buttons */}
          {isFlipped && (
            <div className="space-y-2 animate-fadeIn">
              <p className="text-center text-xs font-semibold text-slate-500">Rate your recall accuracy:</p>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => handleRating(1)}
                  className="py-3 rounded-2xl bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/20 text-xs font-bold transition-all hover:scale-105"
                >
                  Hard (Repeat)
                </button>
                <button
                  onClick={() => handleRating(2)}
                  className="py-3 rounded-2xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/20 text-xs font-bold transition-all hover:scale-105"
                >
                  Good (Recall)
                </button>
                <button
                  onClick={() => handleRating(3)}
                  className="py-3 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-bold transition-all hover:scale-105"
                >
                  Easy (Mastered)
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Decks Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {decks.map((deck) => (
            <div
              key={deck.id}
              onClick={() => {
                setActiveDeckId(deck.id);
                setCurrentCardIndex(0);
                setIsFlipped(false);
              }}
              className="glass-card rounded-3xl p-6 space-y-4 cursor-pointer hover:scale-[1.02] transition-all border-l-4 group"
              style={{ borderLeftColor: deck.color }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{deck.subject}</span>
                <button
                  onClick={(e) => handleDeleteDeck(deck.id, e)}
                  className="opacity-0 group-hover:opacity-100 p-1 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{deck.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{deck.description}</p>
              </div>

              <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-200/60 dark:border-slate-800/60">
                <span className="font-semibold text-slate-700 dark:text-slate-300">{deck.cards.length} Cards</span>
                <span className="text-emerald-500 font-bold group-hover:underline flex items-center gap-1">
                  Start Practice →
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* AI Generator Modal */}
      {showAIGeneratorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md animate-fadeIn">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-4 shadow-2xl border border-white/20">
            <div className="flex items-center gap-2 text-emerald-500">
              <Sparkles className="w-5 h-5" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Generate AI Flashcard Deck</h2>
            </div>

            <form onSubmit={handleGenerateAIDeck} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Subject</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Computer Science"
                  value={aiSubject}
                  onChange={(e) => setAiSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Topic or Concept</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Graph Traversals, BFS & DFS Algorithms"
                  value={aiTopic}
                  onChange={(e) => setAiTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAIGeneratorModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-500 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="flex items-center gap-2 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-semibold shadow-md"
                >
                  <Sparkles className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
                  <span>{isGenerating ? 'Generating...' : 'Create Deck'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
