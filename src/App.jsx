import { useState } from 'react';

import './App.css';
import { Chatbot } from './components/Chatbot';
import User from './components/User';
import { useGemini } from './hooks/useGemini';

function App() {
  const [userInput, setUserInput] = useState('');

  const [messages, setMessages] = useState([]);

  const { sendMessage, loading } = useGemini();

  
async function handleChat(event) {
  event.preventDefault();

  const message = userInput.trim();
  if (!message || loading) return;

  setMessages((prev) => [
    ...prev,
    { role: 'user', text: message },
  ]);

  setUserInput('');

  try {
    const response = await sendMessage(message);

    setMessages((prev) => [
      ...prev,
      { role: 'ai', text: response },
    ]);
  } catch (error) {
    console.error('Chat error:', error);
    setMessages((prev) => [
      ...prev,
      { role: 'ai', text: 'Bir hata oluştu. Lütfen tekrar deneyin.' },
    ]);
  }

  /*
  sendMessage(message)
  .then((response) => {
    setMessages((prev) => [
      ...prev,
      { role: 'ai', text: response },
    ]);
  })
  .catch((error) => {
    console.error(error);

    setMessages((prev) => [
      ...prev,
      { role: 'ai', text: 'Bir hata oluştu. Lütfen tekrar deneyin.' },
    ]);
  });
  */
}


  function handleChange(event) {
    const { value } = event.target;
    setUserInput(value);
  }

  return (
    <div className="flex items-center justify-center h-screen bg-slate-200">
      <div className=" bottom-[calc(4rem+1.5rem)] right-0 m-auto bg-white p-6 rounded-lg border border-[#e5e7eb] w-[440px] h-[634px]">
        {/* Heading */}
        <div className="flex flex-col space-y-1.5 pb-6">
          <h2 className="font-semibold text-lg tracking-tight">Chatbot</h2>
          <p className="text-sm text-[#6b7280] leading-3">AI Assistant | Gemini 3.8 Flash</p>
        </div>

        {/* Chat container */}
        <div
          className="pr-4 h-[474px]"
          style={{ minWidth: '100%', display: 'table' }}
        >
          <div className="max-h-[454px] overflow-auto">
            {messages.map((message, index) =>
              message.role === 'user' ? (
                <User key={index} text={message.text} />
              ) : (
                <Chatbot key={index} text={message.text} />
              )
            )}
            {loading && <Chatbot text="Yanıt hazırlanıyor..." />}
          </div>
        </div>
        {/*input box */}
        <div className="flex items-center pt-0">
          <form
            onSubmit={handleChat}
            className="flex items-center justify-center w-full space-x-2">
            <input
              className="flex h-10 w-full rounded-md border border-[#e5e7eb] px-3 py-2 text-sm placeholder-[#6b7280] focus:outline-none focus:ring-2 focus:ring-[#9ca3af] disabled:cursor-not-allowed disabled:opacity-50 text-[#030712] focus-visible:ring-offset-2"
              placeholder="Message Gemini"
              value={userInput}
              onChange={handleChange}
            />
            <button
              type="submit"
              disabled={loading || !userInput.trim()}
              className="inline-flex items-center justify-center rounded-md text-sm font-medium text-[#f9fafb] disabled:pointer-events-none disabled:opacity-50 bg-black hover:bg-[#111827E6] h-10 px-4 py-2"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
