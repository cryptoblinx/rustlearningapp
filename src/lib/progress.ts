import type { Lesson } from "../data/course.ts";
import type { LessonProgress } from "./store.ts";

export const REVIEW_MS = 4 * 24 * 60 * 60 * 1000;

export type Column = "next" | "doing" | "review" | "solid";

export function column(lesson: Lesson, progress: LessonProgress | undefined, now = Date.now()): Column {
  if (!progress?.started) return "next";
  const exercisesDone = lesson.exercises.every((exercise) => progress.passed.includes(exercise.id));
  if (!exercisesDone) return "doing";
  if (!progress.puzzle) return "review";
  const stamp = Date.parse(progress.reviewedAt ?? progress.solidAt ?? "");
  if (!Number.isFinite(stamp) || now - stamp > REVIEW_MS) return "review";
  return "solid";
}

export function reviewKind(lesson: Lesson, progress: LessonProgress | undefined, now = Date.now()): "puzzle" | "due" | null {
  if (column(lesson, progress, now) !== "review") return null;
  if (!progress?.puzzle) return "puzzle";
  return "due";
}

export function nextUp(list: Lesson[], progress: Record<string, LessonProgress>, now = Date.now()) {
  return (
    list.find((lesson) => reviewKind(lesson, progress[lesson.id], now) === "due") ??
    list.find((lesson) => column(lesson, progress[lesson.id], now) === "doing") ??
    list.find((lesson) => reviewKind(lesson, progress[lesson.id], now) === "puzzle") ??
    list.find((lesson) => column(lesson, progress[lesson.id], now) === "next")
  );
}

export function tally(list: Lesson[], progress: Record<string, LessonProgress>, now = Date.now()) {
  const counts: Record<Column, number> = { next: 0, doing: 0, review: 0, solid: 0 };
  for (const lesson of list) counts[column(lesson, progress[lesson.id], now)] += 1;
  return counts;
}

export const columnLabel: Record<Column, string> = {
  next: "Up next",
  doing: "Doing",
  review: "Review",
  solid: "Solid",
};
