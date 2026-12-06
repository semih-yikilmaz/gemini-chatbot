
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      error: 'Method not allowed',
    });
  }

  const { message } = req.body || {};

  if (typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({
      error: 'Geçerli bir mesaj gönderin.',
    });
  }
  if (message.length > 100) {
    return res.status(400).json({
      error: 'Mesaj en fazla 100 karakter olabilir.',
    });
  }

  try {
    const result = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: message,
      config: {
        maxOutputTokens: 100,
      },
    });

    return res.status(200).json({
      response: result.text,
    });
  } catch (error) {
    console.error('Gemini API Error:', error);

    return res.status(500).json({
      error: 'AI yanıtı alınamadı.',
    });
  }
}
