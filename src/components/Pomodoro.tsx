import { useEffect } from "react";
import { clock, FOCUS_SEC, todayKey, useDesk } from "../lib/store.ts";
import { Icon } from "./Icons.tsx";

export function PomodoroEngine() {
  const mode = useDesk((state) => state.timer.mode);
  const running = useDesk((state) => state.timer.running);
  const remaining = useDesk((state) => state.timer.remaining);

  useEffect(() => {
    const id = window.setInterval(() => {
      const timer = useDesk.getState().timer;
      if (!timer.running || !timer.endsAt) return;
      const left = Math.max(0, Math.ceil((timer.endsAt - Date.now()) / 1000));
      if (left <= 0) {
        useDesk.getState().finishPhase();
        return;
      }
      if (left !== timer.remaining) useDesk.getState().setRemaining(left);
    }, 400);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const timer = useDesk.getState().timer;
    if (timer.running && timer.endsAt && timer.endsAt <= Date.now()) useDesk.getState().finishPhase();
  }, []);

  useEffect(() => {
    if (!running) {
      document.title = "Rust desk";
      return;
    }
    const label = mode === "focus" ? "Focus" : "Break";
    document.title = `${label} ${clock(remaining)} · Rust desk`;
  }, [mode, running, remaining]);

  return null;
}

export function PomodoroChip() {
  const timer = useDesk((state) => state.timer);
  const pause = useDesk((state) => state.pause);
  const resume = useDesk((state) => state.resume);
  const startFocus = useDesk((state) => state.startFocus);
  const phase = timer.mode === "focus" ? "Focus" : "Break";
  const idle = !timer.running && timer.mode === "focus" && timer.remaining === FOCUS_SEC;
  const label = idle ? "Start focus" : timer.running ? `${phase} ${clock(timer.remaining)}` : `Resume ${clock(timer.remaining)}`;
  return (
    <button
      type="button"
      className={`chip ${timer.mode} ${timer.running ? "on" : ""}`}
      onClick={() => {
        if (idle) startFocus();
        else if (timer.running) pause();
        else resume();
      }}
    >
      <Icon name={timer.mode === "break" ? "coffee" : "timer"} />
      {label}
    </button>
  );
}

export function PomodoroPanel() {
  const timer = useDesk((state) => state.timer);
  const focusByDay = useDesk((state) => state.focusByDay);
  const pause = useDesk((state) => state.pause);
  const resume = useDesk((state) => state.resume);
  const startFocus = useDesk((state) => state.startFocus);
  const skipBreak = useDesk((state) => state.skipBreak);
  const today = todayKey();
  const done = focusByDay[today] ?? 0;
  const untilLong = timer.cycle % 4 === 0 ? 4 : 4 - (timer.cycle % 4);
  const longBreak = timer.mode === "break" && timer.cycle % 4 === 0;
  const idle = !timer.running && timer.mode === "focus" && timer.remaining === FOCUS_SEC;

  return (
    <section className={`timer-panel ${timer.mode}`} aria-labelledby="timer-heading">
      <div className="timer-top">
        <h2 id="timer-heading">
          <Icon name={timer.mode === "break" ? "coffee" : "timer"} />
          {timer.mode === "break" ? (longBreak ? "Long break" : "Break") : "Focus"}
        </h2>
        <p className="clock">{clock(timer.remaining)}</p>
      </div>
      <p className="muted">
        {timer.mode === "break"
          ? "Look away from the code. The next focus starts when you press it."
          : `Long break in ${untilLong} focus ${untilLong === 1 ? "block" : "blocks"}.`}
      </p>
      <div className="row">
        {timer.mode === "break" ? (
          <>
            <button type="button" className="btn" onClick={() => (timer.running ? pause() : resume())}>
              {timer.running ? "Pause break" : "Resume break"}
            </button>
            <button type="button" className="btn ghost" onClick={skipBreak}>Skip to focus</button>
          </>
        ) : (
          <button type="button" className="btn" onClick={() => (idle ? startFocus() : timer.running ? pause() : resume())}>
            {idle ? "Start 25 minutes" : timer.running ? "Pause" : "Resume"}
          </button>
        )}
      </div>
      <p className="muted">{done} focus {done === 1 ? "block" : "blocks"} today. One block is a full session.</p>
    </section>
  );
}
