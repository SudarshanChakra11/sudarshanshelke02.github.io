import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Bot, Database, Send, Sparkles, X } from 'lucide-react';
import {
  INITIAL_SUGGESTED_PROMPTS,
  queryLocalKnowledgeBase,
} from '../utils/assistantEngine.js';

const WELCOME_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  text: "Hi! I'm Sudarshan's AI Portfolio Assistant. I run on a predefined local knowledge base covering Sudarshan's skills, projects, experience, education, certifications, publications, GitHub repositories, and contact info. What would you like to explore?",
  suggestedPrompts: INITIAL_SUGGESTED_PROMPTS,
};

export function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && open) setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const sendPrompt = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const reply = queryLocalKnowledgeBase(trimmed);
    const botMsg = {
      id: `bot-${Date.now() + 1}`,
      role: 'assistant',
      text: reply.text,
      links: reply.links,
      suggestedPrompts: reply.suggestedPrompts,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendPrompt(input);
  };

  const handleLinkClick = (link) => {
    if (!link.external && link.href.startsWith('#')) {
      setOpen(false);
      const target = document.getElementById(link.href.slice(1));
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 14 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Sudarshan's AI Portfolio Assistant"
            className="mb-3 flex h-[470px] max-h-[calc(100vh-6rem)] w-[356px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#090E18]/95 shadow-[0_24px_80px_-16px_rgba(0,0,0,0.85)] backdrop-blur-2xl sm:w-[390px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-violet-500/10 px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/15 text-cyan-300">
                  <Bot className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h3 className="font-display text-xs font-semibold text-white sm:text-[13px]">
                    Sudarshan&apos;s AI Portfolio Assistant
                  </h3>
                  <p className="inline-flex items-center gap-1 font-mono text-[10px] text-cyan-200/80">
                    <Database className="h-2.5 w-2.5" />
                    <span>Local Knowledge Base</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3.5 overflow-y-auto px-4 py-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[90%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[12.5px] ${
                      msg.role === 'user'
                        ? 'rounded-br-sm border border-cyan-400/25 bg-gradient-to-r from-cyan-500/25 via-blue-500/25 to-violet-500/25 text-white'
                        : 'rounded-bl-sm border border-white/[0.08] bg-white/[0.04] text-slate-200'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Action Links */}
                  {msg.links && msg.links.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {msg.links.map((link) => (
                        <a
                          key={`${msg.id}-${link.label}`}
                          href={link.href}
                          target={link.external ? '_blank' : undefined}
                          rel={link.external ? 'noopener noreferrer' : undefined}
                          onClick={(e) => {
                            if (!link.external && link.href.startsWith('#')) {
                              e.preventDefault();
                              handleLinkClick(link);
                            }
                          }}
                          className="inline-flex items-center gap-1 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-[10px] text-cyan-200 transition-colors hover:border-cyan-400/50 hover:bg-cyan-500/20"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="h-2.5 w-2.5" />
                        </a>
                      ))}
                    </div>
                  )}

                  {/* Quick Prompt Suggestions */}
                  {msg.suggestedPrompts && msg.suggestedPrompts.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {msg.suggestedPrompts.map((prompt) => (
                        <button
                          key={`${msg.id}-${prompt}`}
                          type="button"
                          onClick={() => sendPrompt(prompt)}
                          className="rounded-full border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 text-[10.5px] text-slate-300 transition-colors hover:border-cyan-400/40 hover:bg-white/[0.07] hover:text-cyan-100"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-white/[0.08] bg-[#060A12]/90 p-3"
            >
              <div className="flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.03] px-3 py-1.5 focus-within:border-cyan-400/50">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about projects, skills, contact..."
                  aria-label="Ask Sudarshan's portfolio assistant"
                  className="w-full bg-transparent text-xs text-white placeholder:text-slate-500 focus:outline-none sm:text-[12.5px]"
                />
                <button
                  type="submit"
                  aria-label="Send question"
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 transition-opacity hover:opacity-90"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-1.5 text-center font-mono text-[9.5px] text-slate-500">
                Instant answers from local data · No external LLM connected
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        aria-label={open ? 'Close AI Portfolio Assistant' : 'Open AI Portfolio Assistant'}
        aria-expanded={open}
        className="ml-auto flex items-center gap-2.5 rounded-full border border-cyan-400/35 bg-[#0A101E]/92 px-4 py-3 text-xs font-medium text-white shadow-[0_14px_40px_-8px_rgba(34,211,238,0.35)] backdrop-blur-xl transition-colors hover:border-cyan-400/60"
      >
        <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-500 text-slate-950">
          {open ? <X className="h-3.5 w-3.5" /> : <Sparkles className="h-3.5 w-3.5" />}
        </span>
        <span className="hidden font-display sm:inline">AI Assistant</span>
      </motion.button>
    </div>
  );
}
