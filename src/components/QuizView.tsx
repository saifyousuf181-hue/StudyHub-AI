import React, { useState } from 'react';
import { HelpCircle, Sparkles, CheckCircle2, XCircle, Award, ArrowRight, RotateCcw, Plus, Trash2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Quiz } from '../types';
import { GeminiService } from '../services/geminiService';

interface QuizViewProps {
  quizzes: Quiz[];
  setQuizzes: React.Dispatch<React.SetStateAction<Quiz[]>>;
  onXPEarned: (amount: number) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ quizzes, setQuizzes, onXPEarned }) => {
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [userScore, setUserScore] = useState(0);
  const [isQuizFinished, setIsQuizFinished] = useState(false);

  // Generator Modal State
  const [showGeneratorModal, setShowGeneratorModal] = useState(false);
  const [topic, setTopic] = useState('');
  const [subject, setSubject] = useState('Computer Science');
  const [isGenerating, setIsGenerating] = useState(false);

  const activeQuiz = quizzes.find((q) => q.id === activeQuizId);

  const handleSelectOption = (index: number) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || !activeQuiz) return;

    const currentQuestion = activeQuiz.questions[currentQuestionIndex];
    const isCorrect = selectedOption === currentQuestion.correctAnswerIndex;

    if (isCorrect) {
      setUserScore((prev) => prev + 1);
    }

    setIsAnswerSubmitted(true);
  };

  const handleNextQuestion = () => {
    if (!activeQuiz) return;

    if (currentQuestionIndex < activeQuiz.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      // Quiz Finished!
      const total = activeQuiz.questions.length;
      const finalPercentage = Math.round(((userScore + (selectedOption === activeQuiz.questions[currentQuestionIndex].correctAnswerIndex ? 1 : 0)) / total) * 100);

      setQuizzes((prev) =>
        prev.map((q) => (q.id === activeQuiz.id ? { ...q, completed: true, userScore: finalPercentage } : q))
      );

      setIsQuizFinished(true);
      onXPEarned(finalPercentage >= 75 ? 200 : 100);
      confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } });
    }
  };

  const handleGenerateQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim() || isGenerating) return;

    setIsGenerating(true);
    try {
      const res = await GeminiService.generateQuiz(topic, subject, 4);
      const newQuiz: Quiz = {
        id: Date.now().toString(),
        title: res.quizTitle || `${topic} Quiz`,
        subject,
        completed: false,
        questions: res.questions.map((q: any, idx: number) => ({
          id: `q_${Date.now()}_${idx}`,
          question: q.question,
          options: q.options,
          correctAnswerIndex: q.correctAnswerIndex,
          explanation: q.explanation
        }))
      };

      setQuizzes((prev) => [newQuiz, ...prev]);
      setActiveQuizId(newQuiz.id);
      setCurrentQuestionIndex(0);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
      setUserScore(0);
      setIsQuizFinished(false);
      setShowGeneratorModal(false);
      setTopic('');
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDeleteQuiz = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setQuizzes((prev) => prev.filter((q) => q.id !== id));
    if (activeQuizId === id) setActiveQuizId(null);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="glass-panel rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-pink-500" />
            AI Practice Quiz Generator
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Test your knowledge with instant AI-generated multiple choice quizzes and explanations
          </p>
        </div>

        <button
          onClick={() => setShowGeneratorModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white text-sm font-semibold shadow-md transition-all hover:scale-105"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Generate New Quiz</span>
        </button>
      </div>

      {/* Active Quiz Runner OR Quiz Selection Grid */}
      {activeQuiz ? (
        <div className="glass-panel rounded-3xl p-6 sm:p-10 space-y-6 max-w-2xl mx-auto">
          {!isQuizFinished ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-pink-600 dark:text-pink-400">{activeQuiz.subject}</span>
                <span className="text-xs font-bold text-slate-500">
                  Question {currentQuestionIndex + 1} of {activeQuiz.questions.length}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-pink-500 h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestionIndex + 1) / activeQuiz.questions.length) * 100}%` }}
                />
              </div>

              {/* Question Text */}
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-relaxed">
                {activeQuiz.questions[currentQuestionIndex]?.question}
              </h2>

              {/* Options */}
              <div className="space-y-2.5">
                {activeQuiz.questions[currentQuestionIndex]?.options.map((opt, idx) => {
                  const isCorrect = idx === activeQuiz.questions[currentQuestionIndex].correctAnswerIndex;
                  const isSelected = selectedOption === idx;

                  let optionStyle = 'glass-card border-transparent hover:border-slate-300 dark:hover:border-slate-700';
                  if (isAnswerSubmitted) {
                    if (isCorrect) optionStyle = 'bg-emerald-500/20 border-emerald-500 text-emerald-400 font-bold';
                    else if (isSelected) optionStyle = 'bg-red-500/20 border-red-500 text-red-400 font-bold';
                  } else if (isSelected) {
                    optionStyle = 'bg-indigo-600 text-white border-indigo-600 font-bold';
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isAnswerSubmitted}
                      className={`w-full p-4 rounded-2xl text-left text-xs sm:text-sm transition-all flex items-center justify-between border-2 ${optionStyle}`}
                    >
                      <span>{opt}</span>
                      {isAnswerSubmitted && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                      {isAnswerSubmitted && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Explanation Box when submitted */}
              {isAnswerSubmitted && (
                <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-900 dark:text-indigo-200 space-y-1 animate-fadeIn">
                  <span className="font-bold uppercase tracking-wider text-[10px] text-indigo-500">Explanation</span>
                  <p>{activeQuiz.questions[currentQuestionIndex]?.explanation}</p>
                </div>
              )}

              {/* Submit / Next Controls */}
              <div className="flex justify-end pt-2">
                {!isAnswerSubmitted ? (
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={selectedOption === null}
                    className="px-6 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold shadow-md transition-all"
                  >
                    Submit Answer
                  </button>
                ) : (
                  <button
                    onClick={handleNextQuestion}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition-all"
                  >
                    <span>
                      {currentQuestionIndex < activeQuiz.questions.length - 1 ? 'Next Question' : 'View Quiz Results'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Results Screen */
            <div className="text-center space-y-4 py-6">
              <div className="w-16 h-16 rounded-3xl bg-pink-500/10 text-pink-500 flex items-center justify-center mx-auto shadow-inner">
                <Award className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Quiz Completed!</h2>
              <p className="text-sm text-slate-500">
                You scored <span className="font-bold text-pink-500">{activeQuiz.userScore}%</span> on {activeQuiz.title}
              </p>

              <div className="flex items-center justify-center gap-3 pt-4">
                <button
                  onClick={() => {
                    setActiveQuizId(null);
                    setIsQuizFinished(false);
                  }}
                  className="px-5 py-2.5 rounded-2xl glass-card text-xs font-bold text-slate-700 dark:text-slate-200"
                >
                  Back to All Quizzes
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Quiz Selection Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quizzes.map((quiz) => (
            <div
              key={quiz.id}
              onClick={() => {
                setActiveQuizId(quiz.id);
                setCurrentQuestionIndex(0);
                setSelectedOption(null);
                setIsAnswerSubmitted(false);
                setUserScore(0);
                setIsQuizFinished(false);
              }}
              className="glass-card rounded-3xl p-6 space-y-4 cursor-pointer hover:scale-[1.02] transition-all border-l-4 group border-l-pink-500"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-pink-600 dark:text-pink-400">{quiz.subject}</span>
                <button
                  onClick={(e) => handleDeleteQuiz(quiz.id, e)}
                  className="opacity-0 group-hover:opacity-100 p-1 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{quiz.title}</h3>
                <p className="text-xs text-slate-500 mt-1">{quiz.questions.length} Questions</p>
              </div>

              <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-200/60 dark:border-slate-800/60">
                {quiz.completed ? (
                  <span className="font-bold text-emerald-500 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Score: {quiz.userScore}%
                  </span>
                ) : (
                  <span className="text-slate-400">Not attempted yet</span>
                )}
                <span className="text-pink-500 font-bold group-hover:underline">Start Quiz →</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Generator Modal */}
      {showGeneratorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md animate-fadeIn">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-4 shadow-2xl border border-white/20">
            <div className="flex items-center gap-2 text-pink-500">
              <Sparkles className="w-5 h-5" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Generate AI Practice Quiz</h2>
            </div>

            <form onSubmit={handleGenerateQuiz} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Subject</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. AI & Data Science"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Topic to Test</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Backpropagation & Neural Loss Functions"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowGeneratorModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-500 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="flex items-center gap-2 px-5 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 disabled:opacity-50 text-white font-semibold shadow-md"
                >
                  <Sparkles className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
                  <span>{isGenerating ? 'Generating...' : 'Create Quiz'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
