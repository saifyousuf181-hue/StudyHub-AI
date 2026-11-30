import React, { useState } from 'react';
import { FileText, Plus, Sparkles, Layers, Tag, Trash2, Edit3, Check, Search, BookOpen } from 'lucide-react';
import Markdown from 'react-markdown';
import { SmartNote, FlashcardDeck } from '../types';
import { GeminiService } from '../services/geminiService';

interface SmartNotesViewProps {
  notes: SmartNote[];
  setNotes: React.Dispatch<React.SetStateAction<SmartNote[]>>;
  onGenerateDeckFromNote: (deck: FlashcardDeck) => void;
}

export const SmartNotesView: React.FC<SmartNotesViewProps> = ({ notes, setNotes, onGenerateDeckFromNote }) => {
  const [selectedNoteId, setSelectedNoteId] = useState<string>(notes[0]?.id || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [isGeneratingDeck, setIsGeneratingDeck] = useState(false);
  const [showEditorModal, setShowEditorModal] = useState(false);

  // Editor form state
  const [editTitle, setEditTitle] = useState('');
  const [editSubject, setEditSubject] = useState('Computer Science');
  const [editContent, setEditContent] = useState('');
  const [editTags, setEditTags] = useState('AI, CS, Lecture');

  const selectedNote = notes.find((n) => n.id === selectedNoteId) || notes[0];

  const allTags = Array.from(new Set(notes.flatMap((n) => n.tags)));

  const handleSummarizeNote = async () => {
    if (!selectedNote || isSummarizing) return;
    setIsSummarizing(true);
    try {
      const res = await GeminiService.summarizeNote(selectedNote.title, selectedNote.content, selectedNote.subject);
      setNotes((prev) =>
        prev.map((n) => {
          if (n.id === selectedNote.id) {
            return {
              ...n,
              summary: res.summary,
              keyTakeaways: res.keyTakeaways,
              actionItems: res.actionItems,
              updatedAt: new Date().toISOString()
            };
          }
          return n;
        })
      );
    } catch (err) {
      console.error(err);
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleGenerateFlashcardDeck = async () => {
    if (!selectedNote || isGeneratingDeck) return;
    setIsGeneratingDeck(true);
    try {
      const res = await GeminiService.generateFlashcards(selectedNote.title, selectedNote.subject, 5);
      const newDeck: FlashcardDeck = {
        id: Date.now().toString(),
        title: res.deckTitle || `${selectedNote.title} Deck`,
        subject: selectedNote.subject,
        description: `Auto-generated flashcard deck from note: "${selectedNote.title}"`,
        color: '#8B5CF6',
        lastStudied: new Date().toISOString(),
        cards: res.cards.map((c, idx) => ({
          id: `card_${Date.now()}_${idx}`,
          front: c.front,
          back: c.back,
          masteryLevel: 0
        }))
      };
      onGenerateDeckFromNote(newDeck);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingDeck(false);
    }
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTitle.trim() || !editContent.trim()) return;

    const tagList = editTags.split(',').map((t) => t.trim()).filter((t) => t.length > 0);

    const newNote: SmartNote = {
      id: Date.now().toString(),
      title: editTitle.trim(),
      subject: editSubject,
      content: editContent,
      tags: tagList,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setNotes((prev) => [newNote, ...prev]);
    setSelectedNoteId(newNote.id);
    setShowEditorModal(false);
    setEditTitle('');
    setEditContent('');
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    if (selectedNoteId === id) {
      setSelectedNoteId(notes.find((n) => n.id !== id)?.id || '');
    }
  };

  const filteredNotes = notes.filter((n) => {
    const matchesSearch =
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag === 'all' || n.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="glass-panel rounded-3xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-purple-500" />
            Smart Notes & AI Summarizer
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Capture lecture notes, auto-extract key takeaways, and convert notes into AI flashcards
          </p>
        </div>

        <button
          onClick={() => setShowEditorModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-md transition-all hover:scale-105"
        >
          <Plus className="w-4 h-4" />
          <span>New Note</span>
        </button>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Sidebar: Note List & Search */}
        <div className="glass-panel rounded-3xl p-5 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search notes or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white focus:outline-none"
            />
          </div>

          {/* Tag Filter */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar pb-1">
            <button
              onClick={() => setSelectedTag('all')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap ${
                selectedTag === 'all'
                  ? 'bg-purple-600 text-white'
                  : 'bg-slate-200/60 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400'
              }`}
            >
              All Tags
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap ${
                  selectedTag === tag
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-200/60 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>

          {/* Notes List */}
          <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
            {filteredNotes.map((note) => {
              const isSelected = selectedNote?.id === note.id;
              return (
                <div
                  key={note.id}
                  onClick={() => setSelectedNoteId(note.id)}
                  className={`p-3.5 rounded-2xl cursor-pointer space-y-1.5 transition-all border ${
                    isSelected
                      ? 'bg-purple-500/10 border-purple-500/40 shadow-md'
                      : 'glass-card border-transparent hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-bold text-purple-600 dark:text-purple-400">{note.subject}</span>
                    <span className="text-slate-400">{new Date(note.updatedAt).toLocaleDateString()}</span>
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white truncate">{note.title}</h3>
                  <p className="text-[11px] text-slate-500 line-clamp-2">{note.content}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Main View: Note Reader & AI Actions */}
        {selectedNote ? (
          <div className="lg:col-span-2 glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200/60 dark:border-slate-800/60">
              <div>
                <span className="text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-md bg-purple-500/10 text-purple-600">
                  {selectedNote.subject}
                </span>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">{selectedNote.title}</h2>
              </div>

              {/* AI Action Buttons */}
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={handleSummarizeNote}
                  disabled={isSummarizing}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-md transition-all hover:scale-105 disabled:opacity-50"
                >
                  <Sparkles className={`w-3.5 h-3.5 ${isSummarizing ? 'animate-spin' : ''}`} />
                  <span>{isSummarizing ? 'Summarizing...' : 'AI Summarize'}</span>
                </button>

                <button
                  onClick={handleGenerateFlashcardDeck}
                  disabled={isGeneratingDeck}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md transition-all hover:scale-105 disabled:opacity-50"
                >
                  <Layers className={`w-3.5 h-3.5 ${isGeneratingDeck ? 'animate-spin' : ''}`} />
                  <span>{isGeneratingDeck ? 'Generating Deck...' : 'Convert to Flashcards'}</span>
                </button>

                <button
                  onClick={() => handleDeleteNote(selectedNote.id)}
                  className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-colors"
                  title="Delete Note"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* AI Summary Box (If exists) */}
            {selectedNote.summary && (
              <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-500/10 via-indigo-500/10 to-pink-500/10 border border-purple-500/20 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-purple-600 dark:text-purple-300">
                  <Sparkles className="w-4 h-4" />
                  <span>AI Summary & Core Insights</span>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">{selectedNote.summary}</p>

                {selectedNote.keyTakeaways && selectedNote.keyTakeaways.length > 0 && (
                  <div className="space-y-1 pt-1">
                    <span className="text-[11px] font-bold text-slate-500 uppercase">Key Takeaways</span>
                    <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-300 space-y-0.5">
                      {selectedNote.keyTakeaways.map((k, i) => (
                        <li key={i}>{k}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Note Markdown Content */}
            <div className="prose dark:prose-invert prose-sm max-w-none text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap">
              <Markdown>{selectedNote.content}</Markdown>
            </div>
          </div>
        ) : (
          <div className="lg:col-span-2 glass-panel rounded-3xl p-12 text-center space-y-3 flex flex-col items-center justify-center">
            <FileText className="w-10 h-10 text-slate-400" />
            <h3 className="text-base font-bold text-slate-700 dark:text-slate-300">No note selected</h3>
            <p className="text-xs text-slate-500">Create a new note or select one from the list.</p>
          </div>
        )}
      </div>

      {/* New Note Modal */}
      {showEditorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md animate-fadeIn">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-4 shadow-2xl border border-white/20">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Create Smart Note</h2>

            <form onSubmit={handleSaveNote} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Convolutional Neural Networks Architecture"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Computer Science"
                    value={editSubject}
                    onChange={(e) => setEditSubject(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Tags (comma separated)</label>
                  <input
                    type="text"
                    placeholder="AI, DeepLearning, CNN"
                    value={editTags}
                    onChange={(e) => setEditTags(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-600 dark:text-slate-400 mb-1 font-semibold">Content (Markdown Supported)</label>
                <textarea
                  rows={8}
                  required
                  placeholder="Type or paste lecture notes here..."
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none font-mono"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowEditorModal(false)}
                  className="px-4 py-2 rounded-xl text-slate-500 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold shadow-md"
                >
                  Save Note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
