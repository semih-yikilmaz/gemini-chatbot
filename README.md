# Gemini Chatbot

React, Vite ve Google Gemini API kullanılarak geliştirilmiş güvenli ve modern bir AI chatbot uygulaması.

🔗 **Canlı Demo:** [gemini-chatbot-beta-cyan.vercel.app](https://gemini-chatbot-beta-cyan.vercel.app/)


## Özellikler
- Google Gemini API entegrasyonu
- Vercel Serverless Functions ile güvenli backend (API anahtarı gizli tutulur)
- React ile dinamik sohbet arayüzü
- Markdown yanıt desteği
- Axios ile asenkron API istekleri

## Kurulum

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. Kök dizinde `.env.local` dosyası oluşturup Gemini API anahtarınızı ekleyin:
```env
GEMINI_API_KEY=your_api_key
```

3. Hem frontend hem de serverless API fonksiyonlarını yerel ortamda çalıştırın:
```bash
npx vercel dev
```

## Teknolojiler
- React
- Vite
- Google Gemini API (`@google/genai`)
- Vercel Serverless Functions
- Axios
- Tailwind CSS
- React Markdown
