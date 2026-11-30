import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  Send,
  Trash2,
  Copy,
  Check,
  BookOpen,
  HelpCircle,
  Lightbulb,
  GraduationCap,
  Bot,
  User
} from 'lucide-react';
import Markdown from 'react-markdown';
import { ChatMessage } from '../types';
import { GeminiService } from '../services/geminiService';

interface AIAssistantViewProps {
  messages: ChatMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
}

export const AIAssistantView: React.FC<AIAssistantViewProps> = ({ messages, setMessages }) => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [subjectFilter, setSubjectFilter] = useState('General');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const subjects = ['General', 'Computer Science', 'Mathematics', 'Physics', 'AI & Data Science', 'Chemistry'];

  const promptPresets = [
    { title: 'Explain Concept', text: 'Explain Integration by Parts step-by-step with an intuitive analogy.', icon: Lightbulb },
    { title: 'Study Roadmap', text: 'Create a 3-day review plan for a Data Structures & Algorithms midterm exam.', icon: GraduationCap },
    { title: 'Practice Questions', text: 'Generate 3 challenging conceptual questions on Neural Networks and Backpropagation.', icon: HelpCircle },
    { title: 'Note Breakdown', text: 'How do I distinguish between Time Complexity O(1), O(N), and O(N log N)?', icon: BookOpen }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      subjectContext: subjectFilter
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const assistantText = await GeminiService.askAssistant(
        text.trim(),
        messages,
        subjectFilter !== 'General' ? subjectFilter : undefined
      );

      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: assistantText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error('AI error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    if (window.confirm('Clear all conversation history?')) {
      setMessages([
        {
          id: Date.now().toString(),
          sender: 'assistant',
          text: 'Conversation reset. How can I assist your study session now?',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-4 animate-fadeIn max-w-5xl mx-auto h-[82vh] flex flex-col">
      {/* Header & Subject Context Filters */}
      <div className="glass-panel rounded-3xl p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-0.5 shadow-md flex items-center justify-center">
            <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-indigo-300" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              StudyHub AI Assistant
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                Gemini 3.6 Flash
              </span>
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Interactive academic tutor, problem solver & study roadmap generator
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1">
            {subjects.map((subj) => (
              <button
                key={subj}
                onClick={() => setSubjectFilter(subj)}
                className={`px-3 py-1 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                  subjectFilter === subj
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'bg-slate-200/60 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 hover:bg-slate-300/60'
                }`}
              >
                {subj}
              </button>
            ))}
          </div>

          <button
            onClick={handleClearChat}
            className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-colors shrink-0"
            title="Clear Chat History"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages Stream */}
      <div className="flex-1 glass-panel rounded-3xl p-4 sm:p-6 overflow-y-auto space-y-4">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                  isUser
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gradient-to-tr from-purple-600 to-indigo-600 text-white shadow-md'
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 space-y-2 text-sm ${
                  isUser
                    ? 'bg-indigo-600 text-white rounded-tr-none shadow-md'
                    : 'glass-card text-slate-800 dark:text-slate-100 rounded-tl-none border border-slate-200/60 dark:border-slate-800/60'
                }`}
              >
                <div className="flex items-center justify-between gap-4 text-[10px] opacity-75 border-b border-black/5 dark:border-white/5 pb-1">
                  <span className="font-semibold">{isUser ? 'You' : 'StudyHub AI Tutor'}</span>
                  <div className="flex items-center gap-2">
                    <span>{msg.timestamp}</span>
                    {!isUser && (
                      <button
                        onClick={() => handleCopy(msg.id, msg.text)}
                        className="hover:text-indigo-400 transition-colors"
                        title="Copy Response"
                      >
                        {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      </button>
                    )}
                  </div>
                </div>

                <div className="prose dark:prose-invert prose-sm max-w-none leading-relaxed">
                  <Markdown>{msg.text}</Markdown>
                </div>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center animate-bounce">
              <Bot className="w-4 h-4" />
            </div>
            <div className="glass-card rounded-2xl rounded-tl-none p-4 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-500 animate-spin" />
              <span>Analyzing academic context & composing response...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Preset Quick Prompts & Input Form */}
      <div className="space-y-3 shrink-0">
        {/* Preset Chips */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {promptPresets.map((preset, idx) => {
            const Icon = preset.icon;
            return (
              <button
                key={idx}
                onClick={() => handleSendMessage(preset.text)}
                disabled={isLoading}
                className="p-2.5 rounded-2xl glass-card text-left hover:border-indigo-500/40 transition-all flex items-start gap-2.5 group disabled:opacity-50"
              >
                <div className="p-1.5 rounded-xl bg-indigo-500/10 text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white transition-colors shrink-0">
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{preset.title}</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-1">{preset.text}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="glass-panel rounded-2xl p-2 flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask StudyHub AI about ${subjectFilter}...`}
            disabled={isLoading}
            className="flex-1 px-4 py-2.5 bg-transparent text-slate-900 dark:text-white text-sm focus:outline-none placeholder:text-slate-400"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="p-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-300 dark:disabled:bg-slate-800 text-white shadow-md transition-all flex items-center justify-center shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
