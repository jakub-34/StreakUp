import { STORAGE_KEYS } from './keys';
import type { User } from '../auth/types';

export type LanguageCode = 'sk' | 'en';
export type ThemeMode = 'light' | 'dark';

export interface StorageShape {
  [STORAGE_KEYS.language]: LanguageCode;
  [STORAGE_KEYS.theme]: ThemeMode;
  [STORAGE_KEYS.onboardingCompleted]: boolean;
  [STORAGE_KEYS.user]: User;
}
