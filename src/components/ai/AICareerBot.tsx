import React, { useState } from 'react';
import { Bot, Send, X, Sparkles, User, HelpCircle } from 'lucide-react';

export const AICareerBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'bot' | 'user'; text: string }>>([
    {
      sender: 'bot',
      text: '👋 Hello! I am your AI Career Advisor. Ask me anything about internship interview prep, skill learning roadmaps, resume feedback, or certification choices!'
    }
  ]);
  const [input, setInput] = useState('');

  const quickPrompts = [
    'How do I prepare for an OpenAI technical interview?',
    'What certifications are best for Full-Stack AI?',
    'How do I improve my weekly report score?'
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg = { sender: 'user' as const, text: query };
    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');

    // Simulated AI response
    setTimeout(() => {
      let reply = 'Focus on building end-to-end projects demonstrating clean state management, TypeScript typing, and API integrations. Attach live demo links to your student profile.';
      
      const q = query.toLowerCase();
      if (q.includes('openai') || q.includes('interview')) {
        reply = '💡 For OpenAI technical interviews: 1. Review prompt engineering patterns & streaming responses. 2. Understand vector embeddings & Pinecone DB. 3. Be ready to code a live React component consuming REST/WebSockets.';
      } else if (q.includes('certification') || q.includes('cert')) {
        reply = '🎓 Recommended Certifications: AWS Certified Cloud Practitioner, Meta React Front-End Professional, and Coursera DeepLearning.AI ChatGPT API Specialist.';
      } else if (q.includes('report') || q.includes('weekly')) {
        reply = '📝 To maximize your weekly report AI score: write over 100 words summarizing tasks, include key technical takeaways, and attach a valid GitHub commit link.';
      }

      setMessages(prev => [...prev, { sender: 'bot', text: reply }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2.5 px-4 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-semibold text-xs rounded-full shadow-2xl shadow-indigo-500/40 border border-indigo-400/30 transition transform hover:scale-105"
        >
          <Bot className="w-5 h-5 animate-bounce" />
          <span>AI Career Advisor</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-80 sm:w-96 glass-card rounded-3xl p-4 shadow-2xl border border-indigo-200 dark:border-indigo-800 bg-white/95 dark:bg-slate-900/95 flex flex-col h-[460px] animate-in slide-in-from-bottom-4 duration-200">
          
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-indigo-600 text-white rounded-xl">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold font-heading text-slate-900 dark:text-slate-100">
                  InternSphere AI Advisor
                </h4>
                <p className="text-[10px] text-emerald-500 font-medium">● Online • GPT-4o Powered</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Prompt Suggestions */}
          <div className="py-2 flex flex-wrap gap-1.5 border-b border-slate-100 dark:border-slate-800">
            {quickPrompts.map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSend(prompt)}
                className="px-2 py-1 text-[10px] bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:hover:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-lg text-left transition"
              >
                💡 {prompt}
              </button>
            ))}
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto my-2 space-y-2.5 pr-1 text-xs">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex gap-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'bot' && (
                  <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0 text-[10px]">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`p-2.5 rounded-2xl max-w-[80%] leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-indigo-600 text-white font-medium rounded-tr-none'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-200/50 dark:border-slate-700/50'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input Box */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Ask AI Career Advisor..."
              className="flex-1 text-xs bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-xl px-3 py-2 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              onClick={() => handleSend()}
              className="p-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}

    </div>
  );
};

export default AICareerBot;
