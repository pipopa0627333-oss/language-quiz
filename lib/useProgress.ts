import { useMemo, useSyncExternalStore } from "react";
import type { Progress } from "./types";
 
const STORAGE_KEY = "language-quiz:progress:v2";
const CHANGE_EVENT = "progress-changed";
const EMPTY = "{}";
 
function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}
 
function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY) ?? EMPTY;
}
 
function getServerSnapshot() {
  return EMPTY;
}
 
export function useProgress() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
 
  const progress = useMemo<Progress>(() => {
    try {
      const parsed = JSON.parse(raw);
      return typeof parsed === "object" && parsed !== null ? parsed : {};
    } catch {
      return {};
    }
  }, [raw]);
 
  const saveScore = (slug: string, percent: number) => {
    const best = Math.max(progress[slug] ?? 0, percent);
    const next: Progress = { ...progress, [slug]: best };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };
 
  return { progress, saveScore };
}
