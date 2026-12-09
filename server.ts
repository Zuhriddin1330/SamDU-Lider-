import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

interface CandidateInput {
  id: string;
  name: string;
  faculty: string;
  course: number;
  region: string;
  skills: string[];
  interests: string[];
  schedule: string;
  level: string;
  bio: string;
}

app.post('/api/ai-match', async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: "GEMINI_API_KEY sozlanmagan. Iltimos, Settings > Secrets panelida API kalitni tekshiring.",
    });
  }

  const { projectTitle, neededSkills, schedulePreference, projectGoal, candidates } = req.body as {
    projectTitle?: string;
    neededSkills?: string;
    schedulePreference?: string;
    projectGoal?: string;
    candidates?: CandidateInput[];
  };

  if (!neededSkills || !Array.isArray(candidates) || candidates.length === 0) {
    return res.status(400).json({
      error: "Kerakli ko'nikmalar va nomzodlar ro'yxati yuborilishi shart.",
    });
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const prompt = `Siz SamDU Lider 2.0 platformasining "AI Hamkor Topish" tizimisiz.
Loyiha nomi: ${projectTitle || "Yangi talaba startapi"}
Loyiha maqsadi: ${projectGoal || "Universitet va shahar muammosiga innovatsion yechim yaratish"}
Kerakli ko'nikmalar: ${neededSkills}
Jadval talabi: ${schedulePreference || "Moslashuvchan"}

Quyidagi talabalar ro'yxatidan ko'nikmalar, jadval va qiziqishlar asosida ENG MOS 5 ta talabani tanlang va har biri uchun o'zbek tilida aniq asoslangan tavsiya yozing:
${JSON.stringify(candidates, null, 2)}`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction:
          "Siz universitet startap ekotizimi uchun professional jamoa shakllantiruvchi yordamchisiz. Javobni faqat o'zbek tilida, aniq va samimiy tilda JSON formatida qaytaring. Faqat berilgan nomzod ID laridan foydalaning.",
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: {
              type: Type.STRING,
              description: "Jamoa tuzish bo'yicha 1-2 jumlalik umumiy strategik xulosa.",
            },
            matches: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  studentId: { type: Type.STRING },
                  compatibility: {
                    type: Type.INTEGER,
                    description: "Moslik foizi 65 dan 99 gacha.",
                  },
                  recommendedRole: {
                    type: Type.STRING,
                    description: "Jamoadagi tavsiya etilgan rol (masalan, Backend arxitektor).",
                  },
                  reason: {
                    type: Type.STRING,
                    description: "Nima uchun aynan shu talaba mos ekanligi haqida 1-2 jumla.",
                  },
                },
                required: ['studentId', 'compatibility', 'recommendedRole', 'reason'],
              },
            },
          },
          required: ['summary', 'matches'],
        },
      },
    });

    const rawText = (response.text ?? '{}').trim();
    const parsed = JSON.parse(rawText);
    return res.json(parsed);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'AI tahlilida xatolik yuz berdi.';
    console.error('AI Match Error:', err);
    return res.status(502).json({
      error: `AI hamkor topishda xatolik yuz berdi: ${message}`,
    });
  }
});

async function startServer() {
  const PORT = Number(process.env.PORT) || 3000;

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SamDU Lider 2.0 server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
