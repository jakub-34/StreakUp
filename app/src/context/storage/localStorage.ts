import type { StorageShape } from './types';

const isBrowser = typeof window !== 'undefined';

export const saveLocalStorage = {
  getItem<K extends keyof StorageShape>(key: K): StorageShape[K] | null {
    if (!isBrowser) return null;
    try {
      const raw = window.localStorage.getItem(key);
      if (raw == null) return null;
      return JSON.parse(raw) as StorageShape[K];
    } catch {
      return null;
    }
  },

  setItem<K extends keyof StorageShape>(key: K, value: StorageShape[K]): void {
    if (!isBrowser) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      console.warn('saveLocalStorage: Unable to set item, storage quota might be exceeded.');
    }
  },

  removeItem<K extends keyof StorageShape>(key: K): void {
    if (!isBrowser) return;
    try {
      window.localStorage.removeItem(key);
    } catch {
      console.warn('saveLocalStorage: Unable to remove item from localStorage.');
    }
  },
};
