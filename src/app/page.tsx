'use client';

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { useChat } from 'ai/react';
import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Send, AlertTriangle } from 'lucide-react';

const loadingPhrases = [
  "Shredding documents...",
  "Bribing the bailiff...",
  "Finding a patsy...",
  "Calling Belize...",
  "Fabricating alibis...",
];

function DynamicLoader() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % loadingPhrases.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center space-x-2 font-mono text-sm animate-pulse text-[#111111] font-bold">
      <AlertTriangle className="w-4 h-4" />
      <span>{loadingPhrases[index]}</span>
    </div>
  );
}

export default function LWYRUPChat() {
  const { messages, input, handleInputChange, handleSubmit, isLoading, append } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const suggestedPrompts = [
    "My landlord is ignoring me",
    "I got an unfair parking ticket",
    "I need to break my lease"
  ];

  const handlePromptClick = (prompt: string) => {
    append({
      role: 'user',
      content: prompt,
    });
  };

  return (
    <div className="flex flex-col h-screen bg-transparent text-zinc-50 font-sans selection:bg-[#ffb700] selection:text-black">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-[#ffb700]/20 bg-black/80 backdrop-blur-md sticky top-0 z-10 w-full shrink-0 shadow-[0_4px_30px_rgba(255,183,0,0.05)]">
        <h1 className="text-3xl font-black tracking-tighter text-[#ffb700] uppercase animate-flicker drop-shadow-[0_0_10px_rgba(255,183,0,0.8)] skew-x-[-5deg] italic">
          LWYR UP
        </h1>
        <div className="flex items-center space-x-2 bg-[#111111] border border-zinc-800 px-3 py-1.5 rounded-full">
          <div className="w-2.5 h-2.5 rounded-full bg-[#ff003c] animate-blink shadow-[0_0_8px_rgba(255,0,60,0.8)]" />
          <span className="font-mono text-[10px] text-zinc-400 font-bold uppercase tracking-widest hidden sm:inline-block">
            Line Secure
          </span>
        </div>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 flex flex-col items-center">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center flex-1 w-full max-w-2xl text-center space-y-8 mt-[10vh]">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-300">
              In legal trouble? Don&apos;t drink and drive, but if you do, call me. <span className="text-[#ffb700] block mt-2 text-3xl font-black italic">MAKE IT QUICK.</span>
            </h2>
            <div className="flex flex-col space-y-3 w-full max-w-md">
              {suggestedPrompts.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => handlePromptClick(prompt)}
                  className="px-4 py-3 bg-[#111111] border-2 border-zinc-800 hover:border-[#ffb700] hover:shadow-[0_0_15px_rgba(255,183,0,0.2)] hover:-translate-y-1 text-zinc-300 hover:text-[#ffb700] transition-all rounded-lg text-sm sm:text-base font-bold text-left flex justify-between items-center group skew-x-[-2deg]"
                >
                  <span>{prompt}</span>
                  <Send className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="w-full max-w-2xl space-y-6 pb-20">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex w-full animate-slideIn ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-5 py-3.5 shadow-md ${
                    m.role === 'user'
                      ? 'bg-zinc-800 text-zinc-200 rounded-br-none border border-zinc-700'
                      : 'bg-[#ffb700] text-black rounded-bl-none font-medium shadow-[0_0_15px_rgba(255,183,0,0.15)] border border-yellow-500'
                  }`}
                >
                  {m.role === 'user' ? (
                     <p className="whitespace-pre-wrap">{m.content}</p>
                  ) : (
                    <div className="[&>p]:mb-3 [&>p:last-child]:mb-0 [&>ul]:list-disc [&>ul]:ml-5 [&>ol]:list-decimal [&>ol]:ml-5 [&>h1]:font-bold [&>h1]:text-lg [&>h2]:font-bold [&>strong]:font-black text-sm sm:text-base">
                      <ReactMarkdown>{m.content}</ReactMarkdown>
                    </div>
                  )}
                  {m.role !== 'user' && (
                    <div className="mt-2 text-[10px] font-mono opacity-60 uppercase tracking-widest text-right border-t border-black/10 pt-1">
                      {m.role.toUpperCase()} {'// MSG RCV'}
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start w-full animate-slideIn">
                <div className="bg-[#ffb700] border border-yellow-500 rounded-2xl rounded-bl-none px-5 py-4 max-w-[85%] sm:max-w-[75%] shadow-[0_0_15px_rgba(255,183,0,0.15)]">
                  <DynamicLoader />
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} className="h-1 text-transparent">-</div>
          </div>
        )}
      </main>

      {/* Input Area */}
      <footer className="p-4 sm:p-6 bg-gradient-to-t from-black via-black/80 to-transparent flex justify-center w-full shrink-0 relative">
        <form 
          onSubmit={handleSubmit}
          className="w-full max-w-2xl flex items-end space-x-2"
        >
          <div className="relative flex-1">
            <textarea
              value={input}
              onChange={handleInputChange}
              disabled={isLoading}
              placeholder="Spill details, keep it brief..."
              className="w-full bg-[#111111]/90 backdrop-blur border-2 border-zinc-800 rounded-xl px-4 py-3 sm:py-4 text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#ffb700] focus:border-transparent resize-none min-h-[56px] max-h-32 shadow-sm disabled:opacity-50 font-mono text-sm sm:text-base pb-3"
              rows={1}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  if (input?.trim() && !isLoading) {
                    const form = e.currentTarget.form;
                    if (form) form.requestSubmit();
                  }
                }
              }}
            />
          </div>
          <button
            type="submit"
            disabled={isLoading || !input?.trim()}
            className="flex-shrink-0 bg-[#ffb700] text-[#111111] p-3 sm:p-4 rounded-xl hover:bg-[#ffc833] hover:shadow-[0_0_20px_rgba(255,183,0,0.5)] active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#ffb700] focus:ring-offset-2 focus:ring-offset-black transition-all disabled:opacity-50 disabled:cursor-not-allowed h-[56px] flex items-center justify-center font-black text-lg skew-x-[-5deg]"
          >
            <Send className="w-5 h-5 sm:mr-2" />
            <span className="hidden sm:inline-block">SEND</span>
          </button>
        </form>
      </footer>
    </div>
  );
}
