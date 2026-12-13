import React, { useState, useEffect, useRef } from 'react';
import { Send, MessageSquare, Wrench, CheckCheck, Loader2 } from 'lucide-react';
import { fetchChatHistory, sendChatMessage } from '../services/api';

const QUICK_CHIPS = [
  'I am standing right next to the signal.',
  'My hazard lights are blinking.',
  'Do you have a booster pack with you?',
  'Please call me when you reach.',
];

export default function ChatBox({ requestId, mechanicName }) {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);

  const loadMessages = async () => {
    if (!requestId) return;
    const data = await fetchChatHistory(requestId);
    setMessages(data || []);
  };

  useEffect(() => {
    loadMessages();
    const interval = setInterval(loadMessages, 3500);
    return () => clearInterval(interval);
  }, [requestId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (textToSend) => {
    const text = textToSend || inputText;
    if (!text.trim() || sending) return;

    setSending(true);
    const newMsg = await sendChatMessage(requestId, 'user', text.trim());
    setMessages((prev) => [...prev, newMsg]);
    setInputText('');
    setSending(false);
  };

  return (
    <div className="bg-white dark:bg-charcoal-900 rounded-3xl border border-charcoal-200/80 dark:border-charcoal-800 shadow-sm overflow-hidden flex flex-col h-[420px]">
      
      {/* Header */}
      <div className="p-3.5 px-5 bg-charcoal-50 dark:bg-charcoal-950 border-b border-charcoal-200/80 dark:border-charcoal-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-safety/10 text-safety flex items-center justify-center font-bold">
            <MessageSquare className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-extrabold text-xs text-charcoal-900 dark:text-white">
              Direct Rescue Chat with {mechanicName || 'Mechanic'}
            </h4>
            <span className="text-[10px] text-emerald-500 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Online & Receiving Messages
            </span>
          </div>
        </div>
        <span className="text-[10px] text-slate-400 font-mono">End-to-end Encrypted</span>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3">
        {messages.map((m) => {
          const isUser = m.sender === 'user';
          return (
            <div
              key={m.id || m.timestamp}
              className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className="w-6 h-6 rounded-full bg-charcoal-200 dark:bg-charcoal-700 text-charcoal-700 dark:text-charcoal-200 flex items-center justify-center text-[10px] shrink-0 mb-1">
                  <Wrench className="w-3 h-3" />
                </div>
              )}
              <div
                className={`max-w-[75%] p-3 rounded-2xl text-xs leading-relaxed ${
                  isUser
                    ? 'bg-safety text-white rounded-br-none'
                    : 'bg-charcoal-100 dark:bg-charcoal-800 text-charcoal-800 dark:text-charcoal-100 rounded-bl-none'
                }`}
              >
                <p>{m.message}</p>
                <div
                  className={`flex items-center justify-end gap-1 text-[9px] mt-1 ${
                    isUser ? 'text-white/80' : 'text-slate-400'
                  }`}
                >
                  <span>{new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  {isUser && <CheckCheck className="w-3 h-3" />}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Chips */}
      <div className="px-3 py-1.5 bg-charcoal-50/50 dark:bg-charcoal-950/50 border-t border-charcoal-100 dark:border-charcoal-800 flex gap-1.5 overflow-x-auto no-scrollbar">
        {QUICK_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => handleSend(chip)}
            className="whitespace-nowrap px-2.5 py-1 rounded-full text-[10px] font-medium bg-white dark:bg-charcoal-800 border border-charcoal-200 dark:border-charcoal-700 text-slate-600 dark:text-slate-300 hover:border-safety hover:text-safety transition-colors cursor-pointer shrink-0"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Input Field */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 bg-white dark:bg-charcoal-900 border-t border-charcoal-100 dark:border-charcoal-800 flex items-center gap-2"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type message to mechanic..."
          className="flex-1 px-4 py-2 rounded-xl bg-charcoal-50 dark:bg-charcoal-950 border border-charcoal-200 dark:border-charcoal-800 text-xs text-charcoal-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-safety"
        />
        <button
          type="submit"
          disabled={!inputText.trim() || sending}
          className="p-2.5 rounded-xl bg-safety hover:bg-safety-hover text-white font-bold transition-all cursor-pointer disabled:opacity-50"
        >
          {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        </button>
      </form>

    </div>
  );
}
