export type HabitEmoji = string;

export type HabitWeekday = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export type HabitLast7Days = Record<HabitWeekday, boolean>;

export interface HabitRequest {
  name: string;
  description?: string;
  emoji?: HabitEmoji;
  color?: string;
  currentStreak?: number;
  bestStreak?: number;
  completionRate?: number;
  targetPerWeek?: number;
}

export interface HabitResponse {
  habitId: number;
  name: string;
  description?: string;
  emoji: HabitEmoji;
  color: string;
  currentStreak: number;
  bestStreak: number;
  lifetimeBestStreak: number;
  completionRate: number;
  targetPerWeek: number;
  completedThisWeek: number;
  last7Days: HabitLast7Days;
  isCompletedToday: boolean;
  createdAt: string;
  completionHistory?: Record<string, boolean>;
}
