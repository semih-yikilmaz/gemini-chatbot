import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const rateLimitMap = new Map();
const LIMIT = 10;
const WINDOW_MS = 60 * 1000;
const MAX_CHAR = 500;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const ip = req.headers['x-forwarded-for']?.split(',')[0] || req.socket?.remoteAddress || 'unknown';
  const now = Date.now();
  const userRecord = rateLimitMap.get(ip) || { count: 0, startTime: now };

  if (now - userRecord.startTime > WINDOW_MS) {
    userRecord.count = 1;
    userRecord.startTime = now;
  } else {
    userRecord.count += 1;
  }
  rateLimitMap.set(ip, userRecord);

  if (userRecord.count > LIMIT) {
    return res.status(429).json({
      error: 'Çok fazla istek gönderdiniz. Lütfen 1 dakika bekleyin.',
    });
  }

  const { message } = req.body || {};

  if (typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ error: 'Geçerli bir mesaj gönderin.' });
  }

  if (message.length > MAX_CHAR) {
    return res.status(400).json({
      error: `Mesaj en fazla ${MAX_CHAR} karakter olabilir.`,
    });
  }

  try {
    const result = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: message,
      config: {
        maxOutputTokens: 1024,
      },
    });

    return res.status(200).json({
      response: result.text,
    });
  } catch (error) {
    console.error('Gemini API Error:', error);
    return res.status(500).json({
      error: error.message || 'AI yanıtı alınamadı.',
    });
  }
}
