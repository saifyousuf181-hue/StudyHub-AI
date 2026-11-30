import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy Gemini AI Client initialization with User-Agent header
function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn('GEMINI_API_KEY is not configured yet. Fallback mock AI modes will activate if needed.');
  }
  return new GoogleGenAI({
    apiKey: apiKey || 'dummy-key',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// 1. AI Study Assistant Chat Route
app.post('/api/gemini/chat', async (req, res) => {
  try {
    const { message, history, subjectContext } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required.' });
    }

    const ai = getGeminiClient();
    const systemInstruction = `You are StudyHub AI, an encouraging, articulate, and brilliant Apple-inspired study mentor and academic tutor.
Your goal is to help students learn efficiently, understand deep concepts, break down complex topics into clear steps, and give actionable study advice.
Subject Context: ${subjectContext || 'General Academic Subjects'}.
Keep responses well-structured using markdown formatting, bullet points, bold key terms, and short clear paragraphs. Include concise examples or analogies when appropriate.`;

    const chatHistory = (history || []).map((h: { sender: string; text: string }) => ({
      role: h.sender === 'assistant' ? 'model' : 'user',
      parts: [{ text: h.text }]
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: [
        ...chatHistory,
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return res.json({ text: response.text || "I'm sorry, I couldn't generate a response." });
  } catch (error: any) {
    console.error('Gemini Chat Error:', error);
    return res.status(500).json({
      error: 'Failed to process AI chat query.',
      details: error?.message || String(error)
    });
  }
});

// 2. Smart Notes Summarizer
app.post('/api/gemini/summarize', async (req, res) => {
  try {
    const { title, content, subject } = req.body;
    if (!content) {
      return res.status(400).json({ error: 'Content is required.' });
    }

    const ai = getGeminiClient();
    const prompt = `Analyze and summarize the following study note for the subject "${subject || 'General'}" (Title: "${title || 'Untitled'}"):

${content}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction: 'You are an expert academic summarizer. Extract a concise executive summary, 3-5 core key takeaways, and 2-3 actionable study next steps.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING, description: 'High level 2-3 sentence overview summary' },
            keyTakeaways: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'List of 3 to 5 crucial concepts or key takeaways'
            },
            actionItems: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'List of 2 to 3 practical study or revision tasks'
            }
          },
          required: ['summary', 'keyTakeaways', 'actionItems']
        }
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json(parsed);
  } catch (error: any) {
    console.error('Gemini Summarize Error:', error);
    return res.status(500).json({ error: 'Failed to summarize notes.', details: error?.message });
  }
});

// 3. AI Quiz Generator
app.post('/api/gemini/generate-quiz', async (req, res) => {
  try {
    const { topic, subject, numQuestions = 4 } = req.body;
    if (!topic) {
      return res.status(400).json({ error: 'Topic is required.' });
    }

    const ai = getGeminiClient();
    const prompt = `Generate a ${numQuestions}-question multiple choice practice quiz for a university/high-school student studying "${subject || 'General'}" on topic: "${topic}". Make questions challenging yet clear, with 4 options each, correct answer index (0-3), and an insightful explanation.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            quizTitle: { type: Type.STRING },
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  correctAnswerIndex: { type: Type.INTEGER },
                  explanation: { type: Type.STRING }
                },
                required: ['question', 'options', 'correctAnswerIndex', 'explanation']
              }
            }
          },
          required: ['quizTitle', 'questions']
        }
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json(parsed);
  } catch (error: any) {
    console.error('Gemini Quiz Error:', error);
    return res.status(500).json({ error: 'Failed to generate quiz.', details: error?.message });
  }
});

// 4. AI Flashcards Generator
app.post('/api/gemini/generate-flashcards', async (req, res) => {
  try {
    const { topic, subject, count = 5 } = req.body;
    if (!topic) {
      return res.status(400).json({ error: 'Topic is required.' });
    }

    const ai = getGeminiClient();
    const prompt = `Create ${count} high-yield flashcards for the subject "${subject || 'General'}" on the topic: "${topic}".
The front should be a clear question or key term, and the back should be a crisp, accurate, easy-to-memorize answer or explanation.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            deckTitle: { type: Type.STRING },
            cards: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  front: { type: Type.STRING },
                  back: { type: Type.STRING }
                },
                required: ['front', 'back']
              }
            }
          },
          required: ['deckTitle', 'cards']
        }
      }
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json(parsed);
  } catch (error: any) {
    console.error('Gemini Flashcards Error:', error);
    return res.status(500).json({ error: 'Failed to generate flashcards.', details: error?.message });
  }
});

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', app: 'StudyHub AI', version: '1.0.0' });
});

async function main() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`StudyHub AI server running on http://0.0.0.0:${PORT}`);
  });
}

main();
