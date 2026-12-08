import { create } from "zustand";
import { persist } from "zustand/middleware";

export type LessonProgress = {
  started: boolean;
  passed: string[];
  puzzle: boolean;
  solidAt?: string;
  reviewedAt?: string;
};

export type TimerMode = "focus" | "break";

export type Timer = {
  mode: TimerMode;
  running: boolean;
  endsAt: number | null;
  remaining: number;
  cycle: number;
};

export type StayDraft = {
  date: string;
  rustup: boolean;
  rustsec: boolean;
};

export const FOCUS_SEC = 25 * 60;

export const todayKey = () => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
};

const freshStay = (date = todayKey()): StayDraft => ({ date, rustup: false, rustsec: false });

const idleTimer = (): Timer => ({
  mode: "focus",
  running: false,
  endsAt: null,
  remaining: FOCUS_SEC,
  cycle: 0,
});

export type ProgressSlice = {
  lessons: Record<string, LessonProgress>;
  stayCurrentOn: string;
  stayDraft: StayDraft;
  focusByDay: Record<string, number>;
};

type Desk = ProgressSlice & {
  timer: Timer;
  startLesson: (id: string) => void;
  passItem: (lessonId: string, exerciseId: string, exerciseCount: number) => void;
  passPuzzle: (lessonId: string, exerciseCount: number) => void;
  markReviewed: (id: string) => void;
  toggleStay: (key: "rustup" | "rustsec") => void;
  setRemaining: (remaining: number) => void;
  finishPhase: () => void;
  pause: () => void;
  resume: () => void;
  startFocus: () => void;
  skipBreak: () => void;
  replaceProgress: (progress: ProgressSlice) => void;
};

function blank(idExists: LessonProgress | undefined): LessonProgress {
  return {
    started: true,
    passed: idExists?.passed ?? [],
    puzzle: idExists?.puzzle ?? false,
    solidAt: idExists?.solidAt,
    reviewedAt: idExists?.reviewedAt,
  };
}

function withSolid(progress: LessonProgress, exerciseCount: number): LessonProgress {
  const done = progress.passed.length >= exerciseCount && progress.puzzle;
  if (!done) return progress;
  return { ...progress, solidAt: progress.solidAt ?? new Date().toISOString() };
}

export const useDesk = create<Desk>()(
  persist(
    (set) => ({
      lessons: {},
      stayCurrentOn: "",
      stayDraft: freshStay(),
      focusByDay: {},
      timer: idleTimer(),
      startLesson: (id) =>
        set((state) => ({
          lessons: { ...state.lessons, [id]: blank(state.lessons[id]) },
        })),
      passItem: (lessonId, exerciseId, exerciseCount) =>
        set((state) => {
          const prev = blank(state.lessons[lessonId]);
          const passed = prev.passed.includes(exerciseId) ? prev.passed : [...prev.passed, exerciseId];
          return { lessons: { ...state.lessons, [lessonId]: withSolid({ ...prev, passed }, exerciseCount) } };
        }),
      passPuzzle: (lessonId, exerciseCount) =>
        set((state) => {
          const prev = blank(state.lessons[lessonId]);
          return { lessons: { ...state.lessons, [lessonId]: withSolid({ ...prev, puzzle: true }, exerciseCount) } };
        }),
      markReviewed: (id) =>
        set((state) => {
          const prev = state.lessons[id];
          if (!prev) return state;
          return { lessons: { ...state.lessons, [id]: { ...prev, reviewedAt: new Date().toISOString() } } };
        }),
      toggleStay: (key) =>
        set((state) => {
          const today = todayKey();
          const draft = state.stayDraft.date === today ? state.stayDraft : freshStay(today);
          const stayDraft = { ...draft, [key]: !draft[key] };
          const complete = stayDraft.rustup && stayDraft.rustsec;
          const stayCurrentOn = complete ? today : state.stayCurrentOn === today ? "" : state.stayCurrentOn;
          return { stayDraft, stayCurrentOn };
        }),
      setRemaining: (remaining) => set((state) => ({ timer: { ...state.timer, remaining } })),
      finishPhase: () =>
        set((state) => {
          const timer = state.timer;
          if (!timer.running || !timer.endsAt || timer.endsAt > Date.now() + 250) return state;
          if (timer.mode === "focus") {
            const cycle = timer.cycle + 1;
            const remaining = cycle % 4 === 0 ? 15 * 60 : 5 * 60;
            const day = todayKey();
            return {
              focusByDay: { ...state.focusByDay, [day]: (state.focusByDay[day] ?? 0) + 1 },
              timer: { mode: "break", running: true, endsAt: Date.now() + remaining * 1000, remaining, cycle },
            };
          }
          return { timer: { mode: "focus", running: false, endsAt: null, remaining: FOCUS_SEC, cycle: timer.cycle } };
        }),
      pause: () =>
        set((state) => {
          const timer = state.timer;
          if (!timer.running || !timer.endsAt) return state;
          const remaining = Math.max(0, Math.ceil((timer.endsAt - Date.now()) / 1000));
          return { timer: { ...timer, running: false, endsAt: null, remaining } };
        }),
      resume: () =>
        set((state) => {
          if (state.timer.running) return state;
          return { timer: { ...state.timer, running: true, endsAt: Date.now() + state.timer.remaining * 1000 } };
        }),
      startFocus: () =>
        set((state) => ({
          timer: { mode: "focus", running: true, endsAt: Date.now() + FOCUS_SEC * 1000, remaining: FOCUS_SEC, cycle: state.timer.cycle },
        })),
      skipBreak: () =>
        set((state) => ({
          timer: { mode: "focus", running: false, endsAt: null, remaining: FOCUS_SEC, cycle: state.timer.cycle },
        })),
      replaceProgress: (progress) => set(progress),
    }),
    { name: "rust-desk-v1" },
  ),
);

export function clock(seconds: number) {
  const safe = Math.max(0, seconds);
  const minutes = Math.floor(safe / 60);
  const rest = safe % 60;
  return `${minutes}:${rest.toString().padStart(2, "0")}`;
}

export function snapshot(state: ProgressSlice): ProgressSlice {
  return {
    lessons: state.lessons,
    stayCurrentOn: state.stayCurrentOn,
    stayDraft: state.stayDraft,
    focusByDay: state.focusByDay,
  };
}
