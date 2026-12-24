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
