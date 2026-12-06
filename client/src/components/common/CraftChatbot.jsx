import React, { useState, useRef, useEffect } from 'react';
import { toast } from 'react-toastify';
import { MessageCircle, X, Send, Sparkles, Bot, User } from 'lucide-react';
import chatService from '../../services/chatService';

const QUICK_PROMPTS = [
  'What handmade crafts do you have?',
  'Tell me about Dumbara Weaving',
  'How does fair-trade & shipping work?',
  'Who are your master artisans?',
];

/**
 * Floating LankaCraft Heritage Concierge Chatbot
 * Trained strictly on LankaCraft store, craft, artisan, and shipping details.
 */
export default function CraftChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Ayubowan! Welcome to LankaCraft. Ask me anything about our Sri Lankan handmade crafts, artisans, prices, or worldwide delivery.',
    },
  ]);

  const messagesEndRef = useRef(null);
  const sendMessageRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  const sendUserMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg = { role: 'user', content: trimmed };
    const historyForApi = messages.slice(1).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const data = await chatService.sendMessage(trimmed, historyForApi);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: data.reply || 'Ayubowan! How else can I help you explore our crafts?',
        },
      ]);
    } catch (err) {
      const errMsg =
        err.response?.data?.message ||
        'Concierge is temporarily unavailable. Please make sure the server is running.';
      toast.error(errMsg);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'Sorry, I am having trouble connecting right now. You can also reach our Guild Concierge at concierge@lankacraft.lk or +94 (11) 268-4500.',
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  sendMessageRef.current = sendUserMessage;

  useEffect(() => {
    const handleAskBot = (event) => {
      const prompt = event?.detail?.prompt;
      if (!prompt) return;
      setIsOpen(true);
      setTimeout(() => {
        sendMessageRef.current?.(prompt);
      }, 120);
    };

    window.addEventListener('lankacraft:ask-bot', handleAskBot);
    return () => window.removeEventListener('lankacraft:ask-bot', handleAskBot);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    sendUserMessage(input);
  };

  return (
    <div className="fixed bottom-20 right-4 md:bottom-5 md:right-5 z-50">
      {/* Chat Window */}
      {isOpen && (
        <div
          className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[370px] h-[500px] bg-white rounded-3xl border border-cream-dark shadow-2xl flex flex-col overflow-hidden animate-fade-in"
          role="dialog"
          aria-label="LankaCraft Heritage Concierge Chat"
        >
          {/* Header */}
          <div className="bg-green-dark text-white px-5 py-4 flex items-center justify-between border-b border-green">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-green text-gold flex items-center justify-center border border-gold/30 shrink-0">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-serif font-bold text-white leading-tight">
                  LankaCraft Concierge
                </h3>
                <p className="text-[10px] text-gold font-medium flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                  Heritage &amp; Craft Assistant
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-xl text-cream/70 hover:text-white hover:bg-white/10 transition"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-cream/50">
            {messages.map((msg, idx) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={idx}
                  className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div className="w-6 h-6 rounded-full bg-green text-gold flex items-center justify-center shrink-0">
                      <Bot className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                  )}
                  <div
                    className={`max-w-[78%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed whitespace-pre-line ${
                      isUser
                        ? 'bg-terracotta text-white rounded-br-sm'
                        : 'bg-white text-brandText border border-cream-dark rounded-bl-sm shadow-sm'
                    }`}
                  >
                    {msg.content}
                  </div>
                  {isUser && (
                    <div className="w-6 h-6 rounded-full bg-terracotta/15 text-terracotta flex items-center justify-center shrink-0">
                      <User className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                  )}
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-end gap-2 justify-start">
                <div className="w-6 h-6 rounded-full bg-green text-gold flex items-center justify-center shrink-0">
                  <Bot className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
                <div className="bg-white border border-cream-dark px-4 py-2.5 rounded-2xl rounded-bl-sm shadow-sm flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green/50 animate-bounce" />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-green/50 animate-bounce"
                    style={{ animationDelay: '0.15s' }}
                  />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-green/50 animate-bounce"
                    style={{ animationDelay: '0.3s' }}
                  />
                </div>
              </div>
            )}

            {/* Quick Suggestion Chips on first open */}
            {messages.length === 1 && !isTyping && (
              <div className="pt-2 flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendUserMessage(prompt)}
                    className="text-[11px] font-semibold bg-white hover:bg-green hover:text-white text-green border border-cream-dark px-2.5 py-1.5 rounded-xl transition text-left"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-cream-dark flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about crafts, artisans, shipping..."
              className="flex-1 px-3.5 py-2 rounded-xl border border-cream-dark bg-cream/40 text-xs text-brandText placeholder:text-brandText-light focus:outline-none focus:ring-1 focus:border-terracotta focus:ring-terracotta"
              disabled={isTyping}
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="w-9 h-9 rounded-xl bg-green hover:bg-green-dark text-white flex items-center justify-center transition disabled:opacity-40 shrink-0"
              aria-label="Send message"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="ml-auto flex items-center gap-2 px-4 py-3 rounded-full bg-green hover:bg-green-dark text-white border border-gold/40 shadow-xl transition active:scale-95"
        aria-label={isOpen ? 'Close LankaCraft Concierge' : 'Open LankaCraft Concierge'}
      >
        {isOpen ? (
          <X className="w-5 h-5 text-gold" aria-hidden="true" />
        ) : (
          <MessageCircle className="w-5 h-5 text-gold" aria-hidden="true" />
        )}
        <span className="text-xs font-bold tracking-wide hidden sm:inline">
          {isOpen ? 'Close' : 'Craft Concierge'}
        </span>
      </button>
    </div>
  );
}
