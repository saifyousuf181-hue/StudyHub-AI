import React, { useState } from 'react';
import { GraduationCap, Plus, Calendar, Clock, Sparkles, CheckCircle2, Sliders, Trash2 } from 'lucide-react';
import { Exam, ExamTopic } from '../types';

interface ExamPlannerViewProps {
  exams: Exam[];
  setExams: React.Dispatch<React.SetStateAction<Exam[]>>;
  onAskAIPlan: (examTitle: string, subject: string, topics: string[]) => void;
}

export const ExamPlannerView: React.FC<ExamPlannerViewProps> = ({ exams, setExams, onAskAIPlan }) => {
  const [selectedExamId, setSelectedExamId] = useState<string>(exams[0]?.id || '');
  const [showAddModal, setShowAddModal] = useState(false);

  // New exam form state
  const [subject, setSubject] = useState('Computer Science');
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0]);
  const [importance, setImportance] = useState<'low' | 'medium' | 'high'>('high');
  const [topicsInput, setTopicsInput] = useState('Topic 1, Topic 2, Topic 3');

  const selectedExam = exams.find((e) => e.id === selectedExamId) || exams[0];

  const calculateDaysRemaining = (examDateStr: string) => {
    const diffTime = new Date(examDateStr).getTime() - new Date().getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
  };

  const handleUpdateTopicConfidence = (examId: string, topicId: string, confidence: number) => {
    setExams((prev) =>
      prev.map((e) => {
        if (e.id === examId) {
          const updatedTopics = e.topics.map((t) => (t.id === topicId ? { ...t, confidence } : t));
          return { ...e, topics: updatedTopics };
        }
        return e;
      })
    );
  };

  const handleToggleTopicCompleted = (examId: string, topicId: string) => {
    setExams((prev) =>
      prev.map((e) => {
        if (e.id === examId) {
          const updatedTopics = e.topics.map((t) => (t.id === topicId ? { ...t, completed: !t.completed } : t));
          return { ...e, topics: updatedTopics };
        }
        return e;
      })
    );
  };

  const handleAddExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const topicList: ExamTopic[] = topicsInput
      .split(',')
      .filter((t) => t.trim().length > 0)
      .map((tName, idx) => ({
        id: `tp_${Date.now()}_${idx}`,
        name: tName.trim(),
        confidence: 50,
        completed: false
      }));

    const newExam: Exam = {
      id: Date.now().toString(),
      subject,
      title: title.trim(),
      date,
      importance,
      topics: topicList
    };

    setExams((prev) => [...prev, newExam]);
    setSelectedExamId(newExam.id);
    setShowAddModal(false);
    setTitle('');
  };

  const handleDeleteExam = (id: string) => {
    setExams((prev) => prev.filter((e) => e.id !== id));
    if (selectedExamId === id) {
      setSelectedExamId(exams.find((e) => e.id !== id)?.id || '');
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="glass-panel rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-pink-500" />
            Exam & Revision Planner
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Track midterm countdowns, rate topic confidence, and generate custom study roadmaps
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-md transition-all hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          <span>Schedule Exam</span>
        </button>
      </div>

      {/* Exam Selection Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {exams.map((exam) => {
          const daysLeft = calculateDaysRemaining(exam.date);
          const isSelected = selectedExam?.id === exam.id;
          const totalTopics = exam.topics.length;
          const completedTopics = exam.topics.filter((t) => t.completed).length;
          const avgConfidence =
            totalTopics > 0 ? Math.round(exam.topics.reduce((acc, t) => acc + t.confidence, 0) / totalTopics) : 0;

          return (
            <div
              key={exam.id}
              onClick={() => setSelectedExamId(exam.id)}
              className={`glass-card rounded-3xl p-5 cursor-pointer space-y-3 transition-all relative overflow-hidden border-2 ${
                isSelected
                  ? 'border-indigo-500 shadow-xl scale-[1.02] bg-indigo-50/20 dark:bg-indigo-950/20'
                  : 'border-transparent hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{exam.subject}</span>
                <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-600 text-[10px] font-extrabold uppercase">
                  {daysLeft} Days Left
                </span>
              </div>

              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">{exam.title}</h3>

              <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex justify-between">
                  <span>Topic Progress</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {completedTopics} / {totalTopics} Done
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Avg Confidence</span>
                  <span className="font-bold text-indigo-500">{avgConfidence}%</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Syllabus & AI Roadmap Generator */}
      {selectedExam && (
        <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/60 dark:border-slate-800/60">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600">
                  {selectedExam.subject}
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {selectedExam.date}
                </span>
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">{selectedExam.title}</h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  onAskAIPlan(
                    selectedExam.title,
                    selectedExam.subject,
                    selectedExam.topics.map((t) => `${t.name} (Confidence: ${t.confidence}%)`)
                  )
                }
                className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold shadow-md hover:scale-105 transition-all"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Generate AI Review Plan</span>
              </button>

              <button
                onClick={() => handleDeleteExam(selectedExam.id)}
                className="p-2 rounded-2xl text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-colors"
                title="Delete Exam"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Syllabus Topics Confidence Sliders */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-indigo-500" />
              <span>Syllabus Topic Confidence Levels</span>
            </h3>

            <div className="space-y-3">
              {selectedExam.topics.map((topic) => (
                <div key={topic.id} className="p-4 rounded-2xl glass-card space-y-2">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleToggleTopicCompleted(selectedExam.id, topic.id)}
                        className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                          topic.completed
                            ? 'bg-emerald-500 border-emerald-500 text-white'
                            : 'border-slate-300 dark:border-slate-700 hover:border-indigo-500'
                        }`}
                      >
                        {topic.completed && <CheckCircle2 className="w-4 h-4" />}
                      </button>
                      <span
                        className={`text-sm font-semibold ${
                          topic.completed ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {topic.name}
                      </span>
                    </div>

                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                        topic.confidence >= 80
                          ? 'bg-emerald-500/10 text-emerald-500'
                          : topic.confidence >= 50
                          ? 'bg-amber-500/10 text-amber-500'
                          : 'bg-red-500/10 text-red-500'
                      }`}
                    >
                      {topic.confidence}% Confidence
                    </span>
                  </div>

                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={topic.confidence}
                    onChange={(e) =>
                      handleUpdateTopicConfidence(selectedExam.id, topic.id, parseInt(e.target.value))
                    }
                    className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Add Exam Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md animate-fadeIn">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-4 shadow-2xl border border-white/20">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Schedule Midterm / Exam</h2>

            <form onSubmit={handleAddExam} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Subject</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Computer Science"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Exam Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Data Structures Midterm"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Exam Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Importance</label>
                  <select
                    value={importance}
                    onChange={(e) => setImportance(e.target.value as 'low' | 'medium' | 'high')}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  >
                    <option value="high">High Weightage</option>
                    <option value="medium">Medium Weightage</option>
                    <option value="low">Quiz / Low Weightage</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">
                  Syllabus Topics (Comma Separated)
                </label>
                <textarea
                  rows={2}
                  placeholder="Trees, Graphs, Hash Tables, Dynamic Programming"
                  value={topicsInput}
                  onChange={(e) => setTopicsInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-500 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-md"
                >
                  Save Exam
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
