import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Mail, Send, Terminal as TerminalIcon } from 'lucide-react';
import { PROFILE, PROJECTS, STACK_GROUPS } from '../data/portfolio';

interface ContactTerminalProps {
  copied: boolean;
  onCopyEmail: () => void;
  onOpenCommandPalette: () => void;
  onCommandSound?: () => void;
}

interface CliEntry {
  id: string;
  command: string;
  lines: string[];
  accent?: 'cyan' | 'violet' | 'error' | 'normal';
}

const SUGGESTED_COMMANDS = ['help', 'whoami', 'projects', 'stack', 'email', 'clear'] as const;

const INITIAL_ENTRIES: CliEntry[] = [
  {
    id: 'boot',
    command: 'help',
    accent: 'normal',
    lines: [
      'Available commands:',
      '  help      list available commands',
      '  whoami    short bio of Shahzaib Saghir',
      '  projects  list flagship shipped builds',
      '  stack     print core AI & full-stack tools',
      '  email     print & copy email address',
      '  clear     clear terminal output',
    ],
  },
];

export default function ContactTerminal({
  copied,
  onCopyEmail,
  onOpenCommandPalette,
  onCommandSound,
}: ContactTerminalProps) {
  // Interactive mini-CLI state
  const [entries, setEntries] = useState<CliEntry[]>(INITIAL_ENTRIES);
  const [cliInput, setCliInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Contact form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [entries]);

  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    onCommandSound?.();
    setHistory((prev) => [cmd, ...prev.filter((item) => item !== cmd)].slice(0, 20));
    setHistoryIndex(-1);
    setCliInput('');

    if (cmd === 'clear') {
      setEntries([]);
      return;
    }

    let lines: string[] = [];
    let accent: CliEntry['accent'] = 'normal';

    if (cmd === 'help') {
      lines = [
        'Available commands:',
        '  help      list available commands',
        '  whoami    short bio of Shahzaib Saghir',
        '  projects  list flagship shipped builds',
        '  stack     print core AI & full-stack tools',
        '  email     print & copy email address',
        '  clear     clear terminal output',
      ];
    } else if (cmd === 'whoami') {
      accent = 'cyan';
      lines = [
        `${PROFILE.name} — ${PROFILE.location} (${PROFILE.timezone})`,
        'AI-Native Product Builder, Full-Stack Prototyper & Workflow Automation Architect.',
        'Focus: AI workflow prototypes, bilingual voice flows, MVPs & frontend interfaces.',
      ];
    } else if (cmd === 'projects') {
      accent = 'violet';
      lines = [
        `Built projects & MVPs (${PROJECTS.length} total in Vault):`,
        ...PROJECTS.filter((p) => p.liveUrl || p.repoStatus === 'public').map(
          (p) =>
            `  ${p.index}. ${p.title} — ${p.liveUrl ? 'Live Demo' : 'Public GitHub Repo'}`
        ),
        'Remaining 7 projects are private repos documented as case studies.',
      ];
    } else if (cmd === 'stack') {
      accent = 'cyan';
      lines = STACK_GROUPS.map(
        (group) => `  ${group.title}: ${group.nodes.map((n) => n.name).join(', ')}`
      );
    } else if (cmd === 'email') {
      onCopyEmail();
      accent = 'cyan';
      lines = [
        PROFILE.email,
        '→ Copied to clipboard. Ready to paste.',
      ];
    } else {
      accent = 'error';
      lines = [
        `Command not found: "${cmd}"`,
        'Try "help" to see available commands.',
      ];
    }

    setEntries((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        command: cmd,
        lines,
        accent,
      },
    ]);
  };

  const handleCliKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(cliInput);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(next);
      setCliInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setCliInput('');
      } else {
        const next = historyIndex - 1;
        setHistoryIndex(next);
        setCliInput(history[next]);
      }
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setError('Please complete all fields before sending.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    onCommandSound?.();
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setError('');
    setSubmitted(false);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name || 'Visitor'}`
  )}&body=${encodeURIComponent(message)}`;

  return (
    <footer id="contact" className="pt-20 pb-28 sm:pb-32 scroll-mt-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-xl mb-10">
          <p className="font-mono text-xs text-[var(--accent-cyan)]">Terminal &amp; Contact</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink)]">
            Let&apos;s build something sharp.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
            Run quick commands in the interactive terminal or send a note directly below.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Interactive Mini-CLI Terminal */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-[var(--hairline-strong)] bg-[#0c0c10] text-zinc-200 shadow-2xl">
              {/* Window chrome */}
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                    <TerminalIcon className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    shahzaib@os:~
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2 py-1 text-[11px] font-medium text-zinc-200 transition-colors hover:border-cyan-400/60 hover:text-cyan-300 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-cyan-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>

              {/* Scrollable output log */}
              <div
                ref={outputRef}
                onClick={() => inputRef.current?.focus()}
                className="h-[250px] overflow-y-auto p-4 font-mono text-xs leading-relaxed space-y-4 cursor-text"
              >
                {entries.length === 0 ? (
                  <p className="text-zinc-500">
                    Terminal cleared. Type &ldquo;help&rdquo; or click a command below.
                  </p>
                ) : (
                  entries.map((entry) => (
                    <div key={entry.id} className="space-y-1">
                      <div className="flex items-center gap-2 text-zinc-100">
                        <span className="text-cyan-400">$</span>
                        <span>{entry.command}</span>
                      </div>
                      <div
                        className={`pl-4 space-y-0.5 whitespace-pre-wrap break-words ${
                          entry.accent === 'cyan'
                            ? 'text-cyan-200'
                            : entry.accent === 'violet'
                              ? 'text-violet-200'
                              : entry.accent === 'error'
                                ? 'text-rose-300'
                                : 'text-zinc-400'
                        }`}
                      >
                        {entry.lines.map((line, i) => (
                          <div key={i}>{line}</div>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Live input prompt */}
              <div className="flex items-center gap-2 border-t border-white/10 bg-white/[0.02] px-4 py-3 font-mono text-xs">
                <span className="text-cyan-400 shrink-0">shahzaib@os $</span>
                <input
                  ref={inputRef}
                  value={cliInput}
                  onChange={(e) => setCliInput(e.target.value)}
                  onKeyDown={handleCliKeyDown}
                  placeholder="type help, whoami, email..."
                  aria-label="Interactive terminal command input"
                  className="w-full bg-transparent text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
                />
              </div>

              {/* Suggested clickable command pills */}
              <div className="flex flex-wrap items-center gap-1.5 border-t border-white/10 bg-white/[0.02] px-4 py-2.5">
                {SUGGESTED_COMMANDS.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => executeCommand(cmd)}
                    className="rounded-md border border-white/12 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-cyan-400/60 hover:bg-cyan-400/10 hover:text-cyan-300 cursor-pointer"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>

            {/* Direct links under terminal */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--ink-muted)]">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--ink)]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-mono">{PROFILE.githubHandle}</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <span className="font-mono text-[var(--ink-subtle)]">
                {PROFILE.location} · {PROFILE.timezone}
              </span>
            </div>
          </div>

          {/* Right: Sleek Inline Message Form */}
          <div className="lg:col-span-6">
            <div className="h-full rounded-2xl border border-[var(--hairline)] bg-[var(--surface)]/90 p-6 sm:p-7 backdrop-blur-md">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--accent-cyan)]/40 bg-[var(--surface-muted)] text-[var(--accent-cyan)]">
                    <Check className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-[var(--ink)]">
                    Message drafted for {PROFILE.firstName}
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--ink-muted)]">
                    Thanks, {name}. Your note is ready to send directly from your email client,
                    or copy <span className="font-mono">{PROFILE.email}</span> from the terminal.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-lg bg-[var(--ink)] px-4 py-2.5 text-sm font-medium text-[var(--canvas)] transition-opacity hover:opacity-90"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="rounded-lg border border-[var(--hairline-strong)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)] cursor-pointer"
                    >
                      Send another note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex h-full flex-col space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="text-xs font-medium text-[var(--ink-muted)]">Name</span>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-xl border border-[var(--hairline)] bg-[var(--surface-muted)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent-cyan)]/70 focus:outline-none"
                      />
                    </label>

                    <label className="block">
                      <span className="text-xs font-medium text-[var(--ink-muted)]">Email</span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1.5 w-full rounded-xl border border-[var(--hairline)] bg-[var(--surface-muted)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent-cyan)]/70 focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="flex flex-1 flex-col">
                    <span className="text-xs font-medium text-[var(--ink-muted)]">
                      Project or role details
                    </span>
                    <textarea
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the product, workflow, or role you have in mind..."
                      className="mt-1.5 flex-1 w-full resize-none rounded-xl border border-[var(--hairline)] bg-[var(--surface-muted)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent-cyan)]/70 focus:outline-none"
                    />
                  </label>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-rose-500">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-[var(--ink-subtle)]">
                      Typical response within 24 hours.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-lg bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--canvas)] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
                    >
                      <span>Send Message</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Quiet Copyright Bottom Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[var(--hairline)] pt-6 text-xs text-[var(--ink-subtle)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {PROFILE.name}. Built in {PROFILE.location}.</p>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="font-mono hover:text-[var(--ink)] transition-colors cursor-pointer"
            >
              Command Palette (⌘K)
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--ink)] transition-colors"
            >
              GitHub
            </a>
            <a
              href="#top"
              className="hover:text-[var(--ink)] transition-colors"
            >
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
