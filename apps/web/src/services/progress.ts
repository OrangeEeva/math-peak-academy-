import type { Verdict } from '../../../../packages/math-engine';

export interface Attempt { exerciseId: string; version: number; skills: string[]; answer: string; verdict: Verdict; mistake?: number; at: string }
const KEY = 'math-academy.attempts';

export function listAttempts(): Attempt[] {
  const data: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
  if (!Array.isArray(data)) throw new Error('Saved attempts are damaged');
  return data as Attempt[];
}

/** Returns false if the attempt could not be saved. Existing data is never overwritten on a read error. */
export function saveAttempt(attempt: Attempt): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify([...listAttempts(), attempt]));
    return true;
  } catch {
    return false;
  }
}

export interface Result { lessonId: string; at: string; score: number; total: number; skills: Record<string, { right: number; total: number }> }
export interface Session { ids: string[]; answers: Record<string, string> }
const RESULTS = 'math-academy.results';
const session = (lessonId: string) => `math-academy.session.${lessonId}`;

function read<T>(key: string, fallback: T): T {
  try { return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback; } catch { return fallback; }
}
function write(key: string, value: unknown): boolean {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}

export const listResults = (lessonId: string) => read<Result[]>(RESULTS, []).filter((r) => r.lessonId === lessonId);
export const loadSession = (lessonId: string) => read<Session | null>(session(lessonId), null);
export const saveSession = (lessonId: string, value: Session) => write(session(lessonId), value);
export const clearSession = (lessonId: string) => { try { localStorage.removeItem(session(lessonId)); } catch { /* nothing to remove */ } };

/** A damaged history is left untouched rather than replaced. */
export function saveResult(result: Result): boolean {
  try {
    const all: unknown = JSON.parse(localStorage.getItem(RESULTS) ?? '[]');
    return Array.isArray(all) && write(RESULTS, [...all, result]);
  } catch { return false; }
}
