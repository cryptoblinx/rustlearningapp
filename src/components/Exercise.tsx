import { useState } from "react";
import type { Exercise } from "../data/course.ts";
import { answersMatch, sameOrder, shuffled } from "../lib/grade.ts";
import { useDesk } from "../lib/store.ts";
import { ResultLine } from "./Bits.tsx";

export function ExerciseCard({
  lessonId,
  item,
  exerciseCount,
  puzzle = false,
}: {
  lessonId: string;
  item: Exercise;
  exerciseCount: number;
  puzzle?: boolean;
}) {
  const progress = useDesk((state) => state.lessons[lessonId]);
  const passItem = useDesk((state) => state.passItem);
  const passPuzzle = useDesk((state) => state.passPuzzle);
  const stored = puzzle ? Boolean(progress?.puzzle) : Boolean(progress?.passed.includes(item.id));
  const [picked, setPicked] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [order, setOrder] = useState(() => (item.kind === "reorder" ? shuffled(item.lines, item.answer, `${lessonId}:${item.id}`) : []));
  const [result, setResult] = useState<"idle" | "ok" | "miss">(stored ? "ok" : "idle");

  const shown = stored ? "ok" : result;
  const locked = shown === "ok";

  function check() {
    const ok =
      item.kind === "fill"
        ? answersMatch(text, item.answer)
        : item.kind === "reorder"
          ? sameOrder(order.map((line) => line.id), item.answer)
          : picked === item.answer;
    if (ok) {
      setResult("ok");
      if (puzzle) passPuzzle(lessonId, exerciseCount);
      else passItem(lessonId, item.id, exerciseCount);
      return;
    }
    setResult("miss");
  }

  function retry() {
    setResult("idle");
    setPicked(null);
  }

  function move(index: number, dir: -1 | 1) {
    setOrder((prev) => {
      const next = [...prev];
      const swap = index + dir;
      const left = next[index];
      const right = next[swap];
      if (!left || !right) return prev;
      next[index] = right;
      next[swap] = left;
      return next;
    });
    setResult("idle");
  }

  const ready = item.kind === "fill" ? text.trim().length > 0 : item.kind === "reorder" ? true : picked !== null;

  return (
    <article className={`card ${puzzle ? "puzzle" : ""} ${shown}`}>
      {puzzle && "title" in item && typeof item.title === "string" && <p className="kicker">Puzzle · {item.title}</p>}
      <h3>{item.prompt}</h3>
      {item.kind === "spot" && item.code && (
        <pre className="snippet"><code>{item.code}</code></pre>
      )}
      {item.kind === "choice" || item.kind === "predict" || item.kind === "spot" ? (
        <div className="choice" role="group" aria-label="Answers">
          {item.options.map((option) => (
            <button
              key={option.id}
              type="button"
              aria-pressed={picked === option.id}
              disabled={locked}
              className={shown === "ok" && option.id === item.answer ? "ok" : shown === "miss" && picked === option.id ? "miss" : ""}
              onClick={() => {
                setPicked(option.id);
                setResult("idle");
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      ) : null}
      {item.kind === "fill" && (
        <input
          className="answer"
          value={text}
          disabled={locked}
          placeholder={item.placeholder ?? "Answer"}
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          onChange={(event) => {
            setText(event.target.value);
            setResult("idle");
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              if (ready && !locked) check();
            }
          }}
        />
      )}
      {item.kind === "reorder" && (
        <ol className="order">
          {order.map((line, index) => (
            <li key={line.id}>
              <span>{line.label}</span>
              <span className="row">
                <button type="button" disabled={locked || index === 0} onClick={() => move(index, -1)} aria-label={`Move earlier: ${line.label}`}>Up</button>
                <button type="button" disabled={locked || index === order.length - 1} onClick={() => move(index, 1)} aria-label={`Move later: ${line.label}`}>Down</button>
              </span>
            </li>
          ))}
        </ol>
      )}
      {shown === "idle" && (
        <button type="button" className="btn" disabled={!ready} onClick={check}>Check</button>
      )}
      {shown === "miss" && (
        <div className="feedback">
          <ResultLine ok={false} />
          <p>{item.why}</p>
          <button type="button" className="btn ghost" onClick={retry}>Try again</button>
        </div>
      )}
      {shown === "ok" && (
        <div className="feedback">
          <ResultLine ok />
          <p>{item.why}</p>
        </div>
      )}
    </article>
  );
}
