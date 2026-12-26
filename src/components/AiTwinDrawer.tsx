import { FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Send, X } from 'lucide-react';
import {
  PROJECTS,
  ProjectItem,
  TWIN_QUICK_PROMPTS,
  generateTwinReply,
} from '../data/portfolio';

interface AiTwinDrawerProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  projectIds?: string[];
  followUps?: string[];
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: "Hi — I'm Shahzaib's portfolio twin. Ask about his AI operating systems, tech stack, bilingual voice agents, or availability for remote work.",
  followUps: TWIN_QUICK_PROMPTS,
};

export default function AiTwinDrawer({
  open,
  onClose,
  onSelectProject,
}: AiTwinDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const scrollEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, thinking, open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const sendPrompt = (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || thinking) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setThinking(true);

    window.setTimeout(() => {
      const reply = generateTwinReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: reply.text,
          projectIds: reply.projectIds,
          followUps: reply.followUps,
        },
      ]);
      setThinking(false);
    }, 260);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendPrompt(input);
  };

  return (
    <>
      {/* Slide-over drawer (opened from OS Dock or Command Palette) */}
      <AnimatePresence>
        {open && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Ask Shahzaib's AI Twin"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={onClose}
              className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[var(--hairline-strong)] bg-[var(--surface)] shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[var(--hairline)] px-5 py-4">
                <div>
                  <h2 className="font-display text-base font-semibold text-[var(--ink)]">
                    Shahzaib&apos;s AI Twin
                  </h2>
                  <p className="text-xs text-[var(--ink-subtle)]">
                    Instant answers from portfolio data
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close AI Twin drawer"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--hairline)] text-[var(--ink-muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--ink)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Conversation Thread */}
              <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
                {messages.map((msg) => {
                  const linkedProjects = (msg.projectIds ?? [])
                    .map((id) => PROJECTS.find((p) => p.id === id))
                    .filter((p): p is ProjectItem => Boolean(p));

                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${
                        msg.role === 'user' ? 'items-end' : 'items-start'
                      }`}
                    >
                      <div
                        className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                          msg.role === 'user'
                            ? 'bg-[var(--ink)] text-[var(--canvas)]'
                            : 'border border-[var(--hairline)] bg-[var(--surface-muted)] text-[var(--ink)]'
                        }`}
                      >
                        {msg.text}
                      </div>

                      {linkedProjects.length > 0 && (
                        <div className="mt-2.5 grid w-full max-w-[92%] gap-2">
                          {linkedProjects.map((proj) => (
                            <button
                              key={proj.id}
                              type="button"
                              onClick={() => {
                                onClose();
                                onSelectProject(proj);
                              }}
                              className="group flex items-center justify-between gap-3 rounded-xl border border-[var(--hairline)] bg-[var(--surface)] px-3.5 py-2.5 text-left transition-colors hover:border-[var(--accent-cyan)]/60 cursor-pointer"
                            >
                              <div className="min-w-0">
                                <p className="truncate font-display text-sm font-semibold text-[var(--ink)] group-hover:text-[var(--accent-cyan)] transition-colors">
                                  {proj.title}
                                </p>
                                <p className="truncate text-xs text-[var(--ink-subtle)]">
                                  {proj.category} · {proj.year}
                                </p>
                              </div>
                              <ArrowUpRight
                                className="h-4 w-4 shrink-0 text-[var(--ink-subtle)] group-hover:text-[var(--accent-cyan)]"
                                aria-hidden="true"
                              />
                            </button>
                          ))}
                        </div>
                      )}

                      {msg.followUps && msg.followUps.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5 max-w-[95%]">
                          {msg.followUps.map((prompt) => (
                            <button
                              key={prompt}
                              type="button"
                              onClick={() => sendPrompt(prompt)}
                              className="rounded-lg border border-[var(--hairline-strong)] bg-transparent px-3 py-1.5 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:border-[var(--accent-cyan)]/60 hover:text-[var(--ink)] cursor-pointer"
                            >
                              {prompt}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}

                {thinking && (
                  <div className="inline-flex items-center gap-1.5 rounded-2xl border border-[var(--hairline)] bg-[var(--surface-muted)] px-4 py-3 text-xs text-[var(--ink-muted)]">
                    <span className="font-mono">Thinking...</span>
                  </div>
                )}

                <div ref={scrollEndRef} />
              </div>

              {/* Input bar */}
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 border-t border-[var(--hairline)] p-4"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about projects, stack, or hiring..."
                  className="flex-1 rounded-xl border border-[var(--hairline)] bg-[var(--surface-muted)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent-cyan)]/60 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || thinking}
                  aria-label="Send message"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--ink)] text-[var(--canvas)] transition-opacity hover:opacity-90 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
