'use client';

import { useState } from 'react';

interface Message {
  role: 'user' | 'ai';
  content: string;
}

export default function ChatPage() {
  const [input, setInput] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const sendMessage = async (): Promise<void> => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: input }),
      });
      
      const data = await res.json();
      if (data.text) {
        setMessages((prev) => [...prev, { role: 'ai', content: data.text }]);
      } else {
        throw new Error(data.error || "Unknown error");
      }
    } catch (error) {
      setMessages((prev) => [
        ...prev, 
        { role: 'ai', content: "Sorry, I encountered an error. Please try again." }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-white">
      
      {/* 1. NAVIGATION BAR */}
      <nav className="fixed top-0 w-full z-50 bg-white/10 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tighter italic">Cbot<span className="text-purple-400">.AI</span></div>
          <div className="hidden md:flex gap-8 text-[12px] uppercase tracking-widest font-bold">
            <a href="#" className="hover:text-purple-400 transition-colors">Home</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Services</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Contact Us</a>
          </div>
          <button className="bg-white text-indigo-900 px-5 py-1.5 rounded-full text-xs font-bold hover:scale-105 transition-transform">
            Login
          </button>
        </div>
      </nav>

      {/* 2. CENTER CONTENT (AI ASSISTANT) */}
      <main className="flex-grow flex items-center justify-center pt-24 pb-12 px-4">
        <div className="w-full max-w-2xl bg-white/10 backdrop-blur-2xl rounded-3xl border border-white/20 shadow-2xl flex flex-col overflow-hidden">
          
          {/* AI Header */}
          <div className="p-6 border-b border-white/10 bg-white/5">
            <h2 className="text-xl font-semibold">AI Assistant</h2>
            <p className="text-white/50 text-xs">How can I help you today?</p>
          </div>
          
          {/* Chat Messages Area */}
          <div className="h-[400px] overflow-y-auto p-6 flex flex-col gap-4 scrollbar-hide">
            {messages.length === 0 && (
              <div className="h-full flex items-center justify-center text-white/20 italic">
                Type a message to start...
              </div>
            )}
            {messages.map((m, i) => (
              <div 
                key={i} 
                className={`p-4 rounded-2xl max-w-[85%] text-sm animate-in fade-in slide-in-from-bottom-2 ${
                  m.role === 'user' 
                    ? 'bg-indigo-600 self-end shadow-lg' 
                    : 'bg-white/10 border border-white/10 self-start'
                }`}
              >
                <p className="whitespace-pre-wrap">{m.content}</p>
              </div>
            ))}
            {isLoading && <div className="text-white/40 animate-pulse text-xs">AI is generating...</div>}
          </div>
          

          {/* Input Box */}
          <div className="p-4 bg-black/20 flex gap-3">
            <input 
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm outline-none focus:border-white/40 transition-all placeholder:text-white/20" 
              value={input} 
              placeholder="Ask anything..."
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            />
            <button 
              className="bg-white text-indigo-900 font-bold px-6 py-2 rounded-xl hover:bg-white/90 disabled:opacity-50 transition-all"
              onClick={sendMessage}
              disabled={isLoading}
            >
              {isLoading ? '...' : 'Send'}
            </button>
          </div>
        </div>
      </main>

      {/* 3. FOOTER */}
      <footer className="w-full py-8 border-t border-white/10 bg-black/10 text-center">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-[11px] uppercase tracking-widest">
          <p>© 2026 Cbot.AI. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}