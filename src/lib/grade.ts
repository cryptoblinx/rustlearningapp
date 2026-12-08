import type { Choice } from "../data/course.ts";

export function norm(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

export function answersMatch(given: string, answers: string[]) {
  const cleaned = norm(given);
  return answers.some((answer) => norm(answer) === cleaned);
}

export function sameOrder(given: string[], answer: string[]) {
  return given.length === answer.length && given.every((id, index) => id === answer[index]);
}

function hash(seed: string) {
  let value = 2166136261;
  for (let index = 0; index < seed.length; index += 1) {
    value = Math.imul(value ^ seed.charCodeAt(index), 16777619);
  }
  return value >>> 0;
}

export function shuffled<T extends Choice>(lines: T[], answer: string[], seed: string) {
  const order = [...lines];
  let state = hash(seed);
  for (let index = order.length - 1; index > 0; index -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const swap = state % (index + 1);
    const left = order[index];
    const right = order[swap];
    if (!left || !right) continue;
    order[index] = right;
    order[swap] = left;
  }
  const already = order.every((line, index) => line.id === answer[index]);
  const first = order[0];
  const second = order[1];
  if (already && first && second) {
    order[0] = second;
    order[1] = first;
  }
  return order;
}
