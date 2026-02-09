export const STORAGE_KEYS = {
  language: 'streakup_language',
  theme: 'streakup_theme',
  onboardingCompleted: 'streakup_onboarding_completed',
  user: 'streakup_user',
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];
