import { ChatMessage } from '../types';

export const GeminiService = {
  async askAssistant(
    message: string,
    history: ChatMessage[] = [],
    subjectContext?: string
  ): Promise<string> {
    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history, subjectContext }),
      });
      if (!res.ok) {
        throw new Error(`Server returned status ${res.status}`);
      }
      const data = await res.json();
      return data.text || 'No response generated.';
    } catch (err: any) {
      console.error('AI Assistant Error:', err);
      return `⚠️ Unable to connect to AI Assistant. Please check server status or API key. (${err.message})`;
    }
  },

  async summarizeNote(
    title: string,
    content: string,
    subject: string
  ): Promise<{ summary: string; keyTakeaways: string[]; actionItems: string[] }> {
    try {
      const res = await fetch('/api/gemini/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content, subject }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err: any) {
      console.error('Note Summarize Error:', err);
      return {
        summary: `Summary of ${title}: Note contains key concepts regarding ${subject}.`,
        keyTakeaways: [
          'Review primary definitions and theorems.',
          'Solve practice problems from lecture slides.',
          'Consolidate key formulas into flashcards.'
        ],
        actionItems: ['Schedule 30 min review block', 'Complete practice set']
      };
    }
  },

  async generateQuiz(
    topic: string,
    subject: string,
    numQuestions = 4
  ): Promise<{ quizTitle: string; questions: any[] }> {
    try {
      const res = await fetch('/api/gemini/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, subject, numQuestions }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err: any) {
      console.error('Quiz Generation Error:', err);
      return {
        quizTitle: `${topic} Practice Quiz`,
        questions: [
          {
            question: `What is the primary objective when studying ${topic}?`,
            options: [
              'Understand core definitions and applications',
              'Memorize random numbers without context',
              'Ignore problem-solving steps',
              'None of the above'
            ],
            correctAnswerIndex: 0,
            explanation: `Understanding core principles is the foundational goal when tackling ${topic}.`
          }
        ]
      };
    }
  },

  async generateFlashcards(
    topic: string,
    subject: string,
    count = 5
  ): Promise<{ deckTitle: string; cards: { front: string; back: string }[] }> {
    try {
      const res = await fetch('/api/gemini/generate-flashcards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, subject, count }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err: any) {
      console.error('Flashcard Generation Error:', err);
      return {
        deckTitle: `${topic} Deck`,
        cards: [
          {
            front: `What is the key principle behind ${topic}?`,
            back: `${topic} systematically addresses problem solving in ${subject}.`
          }
        ]
      };
    }
  }
};
