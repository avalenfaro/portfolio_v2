"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { SimpleMarkdown } from "./SimpleMarkdown";
import { useChat, type ChatErrorMessages } from "./useChat";

export type ChatLocale = "en" | "es";

type Copy = {
  title: (name: string) => string;
  subtitle: string;
  greeting: (name: string) => string;
  suggestions: string[];
  placeholder: string;
  send: string;
  stop: string;
  open: string;
  close: string;
  reset: string;
  disclaimer: string;
  errors: ChatErrorMessages;
};

const COPY: Record<ChatLocale, Copy> = {
  en: {
    title: (n) => `Ask about ${n}`,
    subtitle: "AI assistant · answers from his professional profile",
    greeting: (n) =>
      `Hi! I can answer questions about ${n}'s experience, skills and background.`,
    suggestions: [
      "What is his main tech stack?",
      "Tell me about his AI/ML experience",
      "Where has he worked?",
    ],
    placeholder: "Type your question…",
    send: "Send message",
    stop: "Stop response",
    open: "Open chat",
    close: "Close chat",
    reset: "New conversation",
    disclaimer: "AI-generated answers may contain mistakes.",
    errors: {
      rateLimit: "Too many requests. Please try again in a moment.",
      generic: "Something went wrong. Please try again.",
    },
  },
  es: {
    title: (n) => `Pregunta sobre ${n}`,
    subtitle: "Asistente de IA · responde según su perfil profesional",
    greeting: (n) =>
      `¡Hola! Puedo responder preguntas sobre la experiencia, habilidades y trayectoria de ${n}.`,
    suggestions: [
      "¿Cuál es su stack principal?",
      "Cuéntame sobre su experiencia en IA/ML",
      "¿Dónde ha trabajado?",
    ],
    placeholder: "Escribe tu pregunta…",
    send: "Enviar mensaje",
    stop: "Detener respuesta",
    open: "Abrir chat",
    close: "Cerrar chat",
    reset: "Nueva conversación",
    disclaimer: "Las respuestas generadas por IA pueden contener errores.",
    errors: {
      rateLimit: "Demasiadas solicitudes. Intenta nuevamente en un momento.",
      generic: "Ocurrió un error. Intenta nuevamente.",
    },
  },
};

type IconProps = { className?: string };

const iconBase = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const ChatIcon = ({ className }: IconProps) => (
  <svg {...iconBase} className={className}>
    <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.6-.8L3 21l1.9-5.3A8.4 8.4 0 1 1 21 11.5Z" />
  </svg>
);

const CloseIcon = ({ className }: IconProps) => (
  <svg {...iconBase} className={className}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);

const SendIcon = ({ className }: IconProps) => (
  <svg {...iconBase} className={className}>
    <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
  </svg>
);

const StopIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <rect x="6" y="6" width="12" height="12" rx="2" />
  </svg>
);

const ResetIcon = ({ className }: IconProps) => (
  <svg {...iconBase} className={className}>
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" />
  </svg>
);

const SparkIcon = ({ className }: IconProps) => (
  <svg {...iconBase} className={className}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
  </svg>
);

function TypingDots() {
  return (
    <span className="flex items-center gap-1 py-1.5" role="status" aria-label="…">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400"
          style={{ animationDelay: `${i * 150}ms` }}
        />
      ))}
    </span>
  );
}

type ChatWidgetProps = {
  locale?: ChatLocale;
  /** Nombre que aparece en los textos de la interfaz. */
  ownerName?: string;
};

export function ChatWidget({ locale = "en", ownerName = "Álvaro" }: ChatWidgetProps) {
  const t = COPY[locale];
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const { messages, loading, send, stop, reset } = useChat(t.errors);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const stickToBottom = useRef(true);

  // Mantiene el scroll abajo mientras llega la respuesta (salvo que el usuario suba).
  useEffect(() => {
    const el = scrollRef.current;
    if (el && stickToBottom.current) el.scrollTop = el.scrollHeight;
  }, [messages, open]);

  // Enfoca el campo al abrir.
  useEffect(() => {
    if (!open) return;
    const id = setTimeout(() => inputRef.current?.focus(), 80);
    return () => clearTimeout(id);
  }, [open]);

  // Auto-crecimiento del textarea (máx. ~4 líneas).
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 112)}px`;
  }, [input]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
  };

  const submit = (text: string) => {
    const value = text.trim();
    if (!value || loading) return;
    stickToBottom.current = true;
    setInput("");
    void send(value);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    submit(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit(input);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      {/* Panel */}
      <section
        id="chat-panel"
        role="dialog"
        aria-label={t.title(ownerName)}
        aria-hidden={!open}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
        className={[
          "absolute bottom-[4.5rem] right-0 flex flex-col overflow-hidden",
          "h-[min(36rem,calc(100dvh_-_8rem))] w-[calc(100vw_-_2rem)] max-w-[24rem]",
          "origin-bottom-right rounded-2xl border border-slate-200 bg-white",
          "shadow-2xl shadow-slate-900/15 transition-all duration-200 motion-reduce:transition-none",
          open
            ? "visible translate-y-0 scale-100 opacity-100"
            : "invisible translate-y-3 scale-95 opacity-0",
        ].join(" ")}
      >
        {/* Header */}
        <header className="flex items-center gap-3 bg-blue-600 px-4 py-3 text-white">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15">
            <SparkIcon className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-sm font-semibold leading-tight">
              {t.title(ownerName)}
            </h2>
            <p className="truncate text-xs text-blue-100">{t.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={reset}
            disabled={messages.length === 0}
            title={t.reset}
            aria-label={t.reset}
            className="rounded-lg p-1.5 text-blue-100 transition hover:bg-white/15 hover:text-white disabled:pointer-events-none disabled:opacity-40"
          >
            <ResetIcon className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t.close}
            className="rounded-lg p-1.5 text-blue-100 transition hover:bg-white/15 hover:text-white"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </header>

        {/* Mensajes */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          role="log"
          aria-busy={loading}
          className="flex-1 space-y-3 overflow-y-auto bg-slate-50 px-4 py-4 text-sm"
        >
          {messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <SparkIcon className="h-6 w-6" />
              </span>
              <p className="max-w-[16rem] text-slate-600">{t.greeting(ownerName)}</p>
              <div className="flex flex-wrap justify-center gap-2">
                {t.suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => submit(s)}
                    className="rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs text-blue-700 transition hover:border-blue-300 hover:bg-blue-50"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((m, i) => {
              const isUser = m.role === "user";
              const typing = loading && i === messages.length - 1 && !isUser && !m.content;

              const bubble = isUser
                ? "rounded-br-md bg-blue-600 text-white"
                : m.error
                  ? "rounded-bl-md border border-red-200 bg-red-50 text-red-700"
                  : "rounded-bl-md border border-slate-200 bg-white text-slate-800";

              return (
                <div key={m.id} className={isUser ? "flex justify-end" : "flex justify-start"}>
                  <div
                    className={`max-w-[85%] break-words rounded-2xl px-3.5 py-2 leading-relaxed shadow-sm ${bubble}`}
                  >
                    {typing ? (
                      <TypingDots />
                    ) : isUser ? (
                      <p className="whitespace-pre-wrap">{m.content}</p>
                    ) : (
                      <SimpleMarkdown text={m.content} />
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Entrada */}
        <form onSubmit={handleSubmit} className="border-t border-slate-200 bg-white p-3">
          <div className="flex items-end gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
              maxLength={1000}
              placeholder={t.placeholder}
              aria-label={t.placeholder}
              className="max-h-28 flex-1 resize-none bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            {loading ? (
              <button
                type="button"
                onClick={stop}
                aria-label={t.stop}
                title={t.stop}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-800 text-white transition hover:bg-slate-700"
              >
                <StopIcon className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label={t.send}
                title={t.send}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
              >
                <SendIcon className="h-4 w-4" />
              </button>
            )}
          </div>
          <p className="mt-2 text-center text-[11px] text-slate-400">{t.disclaimer}</p>
        </form>
      </section>

      {/* Botón flotante */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? t.close : t.open}
        aria-expanded={open}
        aria-controls="chat-panel"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/30 transition hover:scale-105 hover:bg-blue-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 motion-reduce:transition-none"
      >
        {open ? <CloseIcon className="h-6 w-6" /> : <ChatIcon className="h-6 w-6" />}
      </button>
    </div>
  );
}
