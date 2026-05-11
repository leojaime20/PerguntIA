import type { InterviewPayload } from '../types/interview';
import { emptyInterviewPayload } from '../types/interview';

const STORAGE_KEY = 'perguntia-interview-v1';

function safeParse(json: string | null): InterviewPayload | null {
  if (!json) return null;
  try {
    return JSON.parse(json) as InterviewPayload;
  } catch {
    return null;
  }
}

export function loadInterview(): InterviewPayload {
  try {
    const raw = typeof localStorage === 'undefined' ? null : localStorage.getItem(STORAGE_KEY);
    const parsed = safeParse(raw);
    if (parsed) return parsed;
  } catch {
    /* ignorar quota / modo privado */
  }
  return emptyInterviewPayload();
}

export function saveInterview(data: InterviewPayload): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    /* noop */
  }
}

export function clearInterviewStorage(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* noop */
  }
}
