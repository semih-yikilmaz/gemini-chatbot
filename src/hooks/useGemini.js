
import { useState } from 'react';
import axios from 'axios';

export function useGemini() {
  const [loading, setLoading] = useState(false);

  async function sendMessage(message) {
    setLoading(true);

    try {
      const { data } = await axios.post('/api/chat', {
        message,
      });

      return data.response;
    } finally {
      setLoading(false);
    }
  }

  return { sendMessage, loading };
}
