import type { Column } from "../lib/progress.ts";
import { columnLabel } from "../lib/progress.ts";
import type { IconName } from "./Icons.tsx";
import { Icon } from "./Icons.tsx";

const iconFor: Record<Column, IconName> = {
  next: "next",
  doing: "play",
  review: "alert",
  solid: "check",
};

export function StatusPill({ state }: { state: Column }) {
  return (
    <span className={`pill ${state}`}>
      <Icon name={iconFor[state]} />
      {columnLabel[state]}
    </span>
  );
}

export function DeskNote() {
  return (
    <p className="note">
      Lessons on this desk are original notes. The Book, Rust by Example, and Rustlings keep their own text on the official sites.
    </p>
  );
}

export function ResultLine({ ok }: { ok: boolean }) {
  return (
    <p className={ok ? "result ok" : "result miss"} role="status">
      <Icon name={ok ? "check" : "alert"} />
      {ok ? "Correct" : "Not yet"}
    </p>
  );
}
