"use client";

import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import Image from "next/image";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const { messages, sendMessage, status, error } = useChat({});

  const isLoading = status === "streaming" || status === "submitted";

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage({ parts: [{ type: "text", text: input }], role: "user" });
    setInput("");
  };

  return (
    <div 
      className="fixed bottom-6 right-6 z-50"
      style={{ fontFamily: 'var(--font-albert-sans), sans-serif' }}
    >
      {isOpen ? (
        <div className="w-[360px] h-[550px] bg-white border-[4px] border-[#4285F4] rounded-l-[40px] shadow-2xl flex flex-col relative overflow-hidden transition-all origin-bottom-right">
          {/* Header / Close Button */}
          <button 
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 text-gray-400 hover:text-black z-10"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4 mt-8 pb-[100px]">
            {/* Default Greeting */}
            <div className="bg-[#4285F4] text-white rounded-[20px] px-4 py-2 self-start max-w-[80%] text-[16px] font-semibold leading-[20px]">
              Welcome to GDGoC - Mapua! How can we help you today?
            </div>
            
            {messages.map((m) => (
              <div 
                key={m.id} 
                className={`rounded-[20px] px-4 py-2 max-w-[80%] text-[16px] font-semibold leading-[20px] ${
                  m.role === 'user' 
                    ? 'bg-[#D9D9D9] text-black self-end' 
                    : 'bg-[#4285F4] text-white self-start'
                }`}
              >
                {m.parts?.map((p, i) => p.type === 'text' ? <span key={i}>{p.text}</span> : null)}
              </div>
            ))}
            {isLoading && (
               <div className="bg-[#4285F4] text-white rounded-[20px] px-4 py-2 self-start max-w-[80%] text-[16px] font-semibold leading-[20px] animate-pulse">
                 Typing...
               </div>
            )}
            {error && (
               <div className="bg-red-500 text-white rounded-[20px] px-5 py-3 self-start max-w-[80%] text-[18px] font-semibold leading-[24px]">
                 {error.message.includes('429') || error.message.toLowerCase().includes('too many') || error.message.toLowerCase().includes('quota')
                   ? "You're sending messages too fast! Please wait a moment."
                   : "An error occurred. Please try again later."}
               </div>
            )}
          </div>

          {/* Input Area */}
          <div className="absolute bottom-0 left-0 w-full h-[76px] bg-[#F0F0F0] flex items-center px-4">
            <form onSubmit={onSubmit} className="w-full flex items-center relative">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type out message here..."
                className="w-full pr-[48px] h-[43px] bg-[#D9D9D9] rounded-[50px] px-5 text-[16px] font-semibold text-black placeholder:text-black/50 focus:outline-none"
              />
              <button 
                type="submit" 
                disabled={!(input || '').trim() || isLoading}
                className="absolute right-1 w-[40px] h-[40px] flex items-center justify-center text-[#4285F4] hover:scale-110 disabled:opacity-50 transition-transform"
              >
                {/* Send Icon (Paper Airplane) with custom transform */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transform -rotate-45 ml-1 mb-1">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </button>
            </form>
          </div>
        </div>
      ) : (
        /* Floating Chat Button */
        <button 
          onClick={() => setIsOpen(true)}
          className="w-[70px] h-[70px] bg-[#F0F0F0] border-[3px] border-black rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-transform relative overflow-hidden"
        >
          <Image src="/chatbot/chatbot.png" alt="Chatbot" fill sizes="70px" className="object-contain p-1" />
        </button>
      )}
    </div>
  );
}
