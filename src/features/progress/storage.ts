import {
  CURRENT_SCHEMA_VERSION,
  userProgressSchema,
  type UserProgressStore,
} from '@/types/learning';

const STORAGE_KEY = 'psicolab_ii_progress_v1';
const IDB_NAME = 'psicolab_ii_db';
const IDB_STORE = 'state';

export function createDefaultProgress(): UserProgressStore {
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    updatedAt: new Date().toISOString(),
    xp: 0,
    completedStories: [],
    completedLabs: [],
    completedGames: {},
    favoriteConceptIds: [],
    favoriteSummaryIds: [],
    achievements: [],
    conceptProgress: {},
    flashcardReviews: {},
    examHistory: [],
    mistakes: {},
    activeExamDraft: null,
    preferences: {
      theme: 'light',
      focusMode: false,
      reducedMotion: false,
      fontScale: 'md',
      examDateISO: null,
      dailyMinutesGoal: 30,
      studentName: '',
    },
  };
}

export function migrateProgress(raw: unknown): UserProgressStore {
  const parsed = userProgressSchema.safeParse(raw);
  if (parsed.success) {
    return parsed.data;
  }
  return createDefaultProgress();
}

export function loadProgressSync(): UserProgressStore {
  if (typeof window === 'undefined') return createDefaultProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const json = JSON.parse(raw);
    return migrateProgress(json);
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgressSync(store: UserProgressStore): void {
  if (typeof window === 'undefined') return;
  try {
    const payload = JSON.stringify(store);
    window.localStorage.setItem(STORAGE_KEY, payload);
    void mirrorToIndexedDB(store);
  } catch {
    // Storage quota or private browsing fallback
  }
}

async function mirrorToIndexedDB(store: UserProgressStore): Promise<void> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) return;
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => {
        try {
          const db = req.result;
          const tx = db.transaction(IDB_STORE, 'readwrite');
          tx.objectStore(IDB_STORE).put(store, 'progress');
          tx.oncomplete = () => {
            db.close();
            resolve();
          };
          tx.onerror = () => {
            db.close();
            resolve();
          };
        } catch {
          resolve();
        }
      };
      req.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export async function recoverFromIndexedDB(): Promise<UserProgressStore | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) return null;
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => {
        try {
          const db = req.result;
          const tx = db.transaction(IDB_STORE, 'readonly');
          const getReq = tx.objectStore(IDB_STORE).get('progress');
          getReq.onsuccess = () => {
            db.close();
            if (!getReq.result) {
              resolve(null);
            } else {
              resolve(migrateProgress(getReq.result));
            }
          };
          getReq.onerror = () => {
            db.close();
            resolve(null);
          };
        } catch {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export function exportProgressJSON(store: UserProgressStore): string {
  return JSON.stringify(store, null, 2);
}

export function parseImportedProgressJSON(
  jsonText: string
): { ok: true; data: UserProgressStore } | { ok: false; error: string } {
  try {
    const raw = JSON.parse(jsonText);
    const parsed = userProgressSchema.safeParse(raw);
    if (!parsed.success) {
      return {
        ok: false,
        error:
          'El archivo no coincide con el formato válido de respaldo de PsicoLab II.',
      };
    }
    return { ok: true, data: parsed.data };
  } catch {
    return {
      ok: false,
      error: 'El archivo no es un JSON válido.',
    };
  }
}
