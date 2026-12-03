"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000").replace(/\/+$/, "");

export type Role = "user" | "assistant";

export type Message = {
  id: string;
  role: Role;
  content: string;
  error?: boolean;
};

export type ChatErrorMessages = {
  rateLimit: string;
  generic: string;
};

type ErrorKind = "rate_limit" | "generic";

class ChatError extends Error {
  kind: ErrorKind;

  constructor(kind: ErrorKind) {
    super(kind);
    this.kind = kind;
  }
}

type StreamHandlers = {
  onSession: (sessionId: string) => void;
  onToken: (text: string) => void;
};

/** Consume el endpoint SSE con fetch (EventSource no soporta POST). */
async function streamChat(
  message: string,
  sessionId: string | null,
  { onSession, onToken }: StreamHandlers,
  signal: AbortSignal,
) {
  let res: Response;
  try {
    res = await fetch(`${API_URL}/api/v1/chat/stream`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, session_id: sessionId }),
      signal,
    });
  } catch (err) {
    if ((err as Error).name === "AbortError") throw err;
    throw new ChatError("generic");
  }

  if (res.status === 429) throw new ChatError("rate_limit");
  if (!res.ok || !res.body) throw new ChatError("generic");

  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";

  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;

    buffer += value;
    const frames = buffer.split("\n\n");
    buffer = frames.pop() ?? "";

    for (const frame of frames) {
      let event = "message";
      let data = "";
      for (const line of frame.split("\n")) {
        if (line.startsWith("event: ")) event = line.slice(7);
        else if (line.startsWith("data: ")) data += line.slice(6);
      }
      const payload = JSON.parse(data || "{}");

      if (event === "session") onSession(payload.session_id);
      else if (event === "token") onToken(payload.text);
      else if (event === "error") throw new ChatError("generic");
    }
  }
}

export function useChat(errors: ChatErrorMessages) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const sessionId = useRef<string | null>(null);
  const controller = useRef<AbortController | null>(null);
  const counter = useRef(0);

  useEffect(() => () => controller.current?.abort(), []);

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim();
      if (!text || loading) return;

      const userId = `m${++counter.current}`;
      const botId = `m${++counter.current}`;

      setMessages((prev) => [
        ...prev,
        { id: userId, role: "user", content: text },
        { id: botId, role: "assistant", content: "" },
      ]);
      setLoading(true);

      const ctrl = new AbortController();
      controller.current = ctrl;

      const patchBot = (fn: (m: Message) => Message) =>
        setMessages((prev) => prev.map((m) => (m.id === botId ? fn(m) : m)));

      try {
        await streamChat(
          text,
          sessionId.current,
          {
            onSession: (id) => {
              sessionId.current = id;
            },
            onToken: (t) => patchBot((m) => ({ ...m, content: m.content + t })),
          },
          ctrl.signal,
        );
      } catch (err) {
        if ((err as Error).name === "AbortError") {
          // El usuario detuvo la respuesta: si no llegó nada, quitamos la burbuja vacía.
          setMessages((prev) => prev.filter((m) => !(m.id === botId && !m.content)));
        } else {
          const msg =
            err instanceof ChatError && err.kind === "rate_limit"
              ? errors.rateLimit
              : errors.generic;
          patchBot((m) => ({
            ...m,
            content: m.content ? `${m.content}\n\n${msg}` : msg,
            error: true,
          }));
        }
      } finally {
        setLoading(false);
        if (controller.current === ctrl) controller.current = null;
      }
    },
    [loading, errors],
  );

  const stop = useCallback(() => controller.current?.abort(), []);

  const reset = useCallback(() => {
    controller.current?.abort();
    const id = sessionId.current;
    sessionId.current = null;
    setMessages([]);
    setLoading(false);
    if (id) {
      void fetch(`${API_URL}/api/v1/chat/${id}`, { method: "DELETE" }).catch(() => {});
    }
  }, []);

  return { messages, loading, send, stop, reset };
}
