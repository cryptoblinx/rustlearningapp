import { useEffect } from "react";
import { create } from "zustand";
import type { LessonProgress, ProgressSlice, StayDraft } from "./store.ts";
import { snapshot, useDesk } from "./store.ts";

const ENDPOINT = "/api/sync";

type Remote = {
  v: 1;
  lessons: Record<string, LessonProgress>;
  stayCurrentOn?: string;
  stayDraft?: StayDraft;
  focusByDay?: Record<string, number>;
};

export const useSyncStatus = create<{ label: string }>(() => ({ label: "Saved on this device" }));

function later(a?: string, b?: string) {
  if (!a) return b ?? "";
  if (!b) return a;
  return a > b ? a : b;
}

function isRemote(value: unknown): value is Remote {
  if (!value || typeof value !== "object") return false;
  const snap = value as { v?: unknown; lessons?: unknown };
  return snap.v === 1 && typeof snap.lessons === "object" && snap.lessons !== null;
}

export function mergeProgress(local: ProgressSlice, remote: Remote): ProgressSlice {
  const ids = new Set([...Object.keys(local.lessons), ...Object.keys(remote.lessons)]);
  const lessons: Record<string, LessonProgress> = {};
  for (const id of ids) {
    const left = local.lessons[id];
    const right = remote.lessons[id];
    const passed = [...new Set([...(left?.passed ?? []), ...(right?.passed ?? [])])];
    lessons[id] = {
      started: Boolean(left?.started || right?.started || passed.length || left?.puzzle || right?.puzzle),
      passed,
      puzzle: Boolean(left?.puzzle || right?.puzzle),
      solidAt: later(left?.solidAt, right?.solidAt) || undefined,
      reviewedAt: later(left?.reviewedAt, right?.reviewedAt) || undefined,
    };
  }
  const focusByDay: Record<string, number> = { ...local.focusByDay };
  for (const [day, count] of Object.entries(remote.focusByDay ?? {})) {
    if (typeof count === "number") focusByDay[day] = Math.max(focusByDay[day] ?? 0, count);
  }
  let stayDraft = local.stayDraft;
  if (remote.stayDraft && remote.stayDraft.date === local.stayDraft.date) {
    stayDraft = {
      date: local.stayDraft.date,
      rustup: local.stayDraft.rustup || remote.stayDraft.rustup,
      rustsec: local.stayDraft.rustsec || remote.stayDraft.rustsec,
    };
  } else if (remote.stayDraft && remote.stayDraft.date > local.stayDraft.date) {
    stayDraft = remote.stayDraft;
  }
  return {
    lessons,
    stayCurrentOn: later(local.stayCurrentOn, remote.stayCurrentOn),
    stayDraft,
    focusByDay,
  };
}

async function push() {
  const body = { v: 1, at: new Date().toISOString(), ...snapshot(useDesk.getState()) };
  const response = await fetch(ENDPOINT, {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(String(response.status));
  useSyncStatus.setState({ label: "Synced" });
}

export function SyncBridge() {
  const replaceProgress = useDesk((state) => state.replaceProgress);

  useEffect(() => {
    let cancel = false;
    let ready = false;
    let last = "";
    let timer = 0;

    const begin = () => {
      if (!cancel) void pull();
    };

    async function pull() {
      try {
        const response = await fetch(ENDPOINT);
        if (cancel) return;
        if (!response.ok) throw new Error(String(response.status));
        const body: unknown = await response.json();
        if (cancel) return;
        if (isRemote(body)) replaceProgress(mergeProgress(snapshot(useDesk.getState()), body));
        last = JSON.stringify(snapshot(useDesk.getState()));
        ready = true;
        if (isRemote(body) || body === null) await push();
      } catch {
        if (!cancel) useSyncStatus.setState({ label: "Saved on this device" });
        last = JSON.stringify(snapshot(useDesk.getState()));
        ready = true;
      }
    }

    const unsub = useDesk.subscribe(() => {
      if (!ready) return;
      const next = JSON.stringify(snapshot(useDesk.getState()));
      if (next === last) return;
      last = next;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        void push().catch(() => useSyncStatus.setState({ label: "Saved on this device" }));
      }, 1500);
    });

    const unsubHydrate = useDesk.persist.onFinishHydration(begin);
    if (useDesk.persist.hasHydrated()) begin();

    return () => {
      cancel = true;
      ready = false;
      unsub();
      unsubHydrate();
      window.clearTimeout(timer);
    };
  }, [replaceProgress]);

  return null;
}
