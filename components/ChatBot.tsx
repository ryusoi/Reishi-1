import React, { useState, useRef, useEffect } from 'react';
import { chatWithMycoDoc } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Send, X, MessageCircle, Bot, Sparkles } from 'lucide-react';

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Greetings! I am Myco Doc 🍄. How can I assist you with the miracles of Ganoderma today?', timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // Prepare history for API
    const history = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    const responseText = await chatWithMycoDoc(userMsg.text, history);
    
    const botMsg: ChatMessage = { role: 'model', text: responseText || "I'm meditating on that...", timestamp: Date.now() };
    setMessages(prev => [...prev, botMsg]);
    setIsLoading(false);
  };

  return (
    <>
      {/* Floating Trigger */}
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full bg-gradient-to-r from-emerald-600 to-teal-800 text-white shadow-2xl hover:scale-110 transition-all duration-300 ${isOpen ? 'hidden' : 'block'}`}
      >
        <MessageCircle className="w-8 h-8" />
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500"></span>
        </span>
      </button>

      {/* Main Chat Interface */}
      {isOpen && (
        <div className="fixed bottom-0 right-0 sm:bottom-6 sm:right-6 w-full sm:w-[400px] h-[600px] max-h-screen bg-[#101014] border border-white/10 sm:rounded-2xl shadow-2xl flex flex-col z-50 font-sans overflow-hidden">
          {/* Header */}
          <div className="relative p-4 border-b border-white/10 bg-[#1E1E26] flex items-center justify-between">
             <div className="absolute inset-0 bg-emerald-900/10 z-0"></div>
             <div className="flex items-center gap-3 z-10">
               <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center">
                 <Bot className="w-6 h-6 text-white" />
               </div>
               <div>
                 <h3 className="font-bold text-white">MYCO DOC</h3>
                 <p className="text-xs text-emerald-400 flex items-center gap-1"><Sparkles className="w-3 h-3" /> AI Mycologist</p>
               </div>
             </div>
             <button onClick={() => setIsOpen(false)} className="z-10 text-gray-400 hover:text-white">
               <X className="w-6 h-6" />
             </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-[#101014] to-[#0a0a0c]">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-emerald-600/20 border border-emerald-500/30 text-white rounded-tr-sm' 
                    : 'bg-[#1E1E26] border border-white/5 text-gray-200 rounded-tl-sm'
                }`}>
                  {msg.text.split('\n').map((line, i) => (
                    <p key={i} className="mb-1 last:mb-0">{line}</p>
                  ))}
                </div>
              </div>
            ))}
            {isLoading && (
               <div className="flex justify-start">
                 <div className="bg-[#1E1E26] p-3 rounded-2xl rounded-tl-sm flex gap-1">
                   <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"></span>
                   <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce delay-100"></span>
                   <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce delay-200"></span>
                 </div>
               </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 bg-[#1E1E26] border-t border-white/10">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about Ganoderma formulas..."
                className="w-full bg-[#101014] border border-white/10 rounded-xl py-3 pl-4 pr-12 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500/50"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim()}
                className="absolute right-2 top-2 p-1.5 bg-emerald-600 rounded-lg text-white hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[10px] text-center text-gray-500 mt-2">
              Myco Doc provides general wellness info. Consult a physician for medical advice.
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
