import { useEffect, useState } from "react";
import type { Lesson } from "../data/course.ts";
import { promptFor } from "../data/course.ts";
import { Icon } from "./Icons.tsx";

type Turn = { role: "user" | "assistant"; content: string };

export function Chat({ lesson }: { lesson: Lesson }) {
  const [messages, setMessages] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setMessages([]);
    setDraft("");
    setError("");
  }, [lesson.id]);

  async function send() {
    const text = draft.trim();
    if (!text || busy) return;
    const history = [...messages, { role: "user" as const, content: text }].slice(-8);
    setMessages([...history, { role: "assistant", content: "" }]);
    setDraft("");
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ lessonId: lesson.id, brief: promptFor(lesson.id), messages: history }),
      });
      if (!response.ok || !response.body) {
        setError((await response.text()) || "The help chat could not answer.");
        setMessages(history);
        return;
      }
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      while (true) {
        const step = await reader.read();
        if (step.done) break;
        acc += decoder.decode(step.value, { stream: true });
        const next = acc;
        setMessages([...history, { role: "assistant", content: next }]);
      }
    } catch {
      setError("The help chat is offline. The lesson still works.");
      setMessages(history);
    } finally {
      setBusy(false);
    }
  }

  return (
    <aside className="chat" aria-label="Ask about this lesson">
      <h2>
        <Icon name="chat" />
        Ask about this lesson
      </h2>
      <p className="muted">A question when a sentence does not click. It answers from this page, in English.</p>
      <div className="thread">
        {messages.map((turn, index) => (
          <p key={`${turn.role}-${index}`} className={turn.role}>
            {turn.content || (busy && turn.role === "assistant" ? "…" : "")}
          </p>
        ))}
      </div>
      {error && <p className="result miss" role="alert"><Icon name="alert" />{error}</p>}
      <textarea
        value={draft}
        rows={3}
        placeholder="What is unclear?"
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            void send();
          }
        }}
      />
      <button type="button" className="btn" disabled={busy || !draft.trim()} onClick={() => void send()}>
        {busy ? "Answering" : "Ask"}
      </button>
    </aside>
  );
}
