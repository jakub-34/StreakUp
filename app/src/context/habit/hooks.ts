import { useEffect, useState } from 'react';
import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import { HabitRequest, HabitResponse } from './types';

import { HABITS_STORAGE_KEY, habitResponse, mockHabits } from './mocks';
import { saveLocalStorage } from '../storage/localStorage';

type UseAddHabitMutationProps = UseMutationOptions<
  HabitResponse,
  unknown,
  { request: HabitRequest }
>;

type UseUpdateHabitMutationProps = UseMutationOptions<
  HabitResponse,
  unknown,
  { habitId: number; changes: Partial<HabitResponse> }
>;

type UseDeleteHabitMutationProps = UseMutationOptions<number, unknown, { habitId: number }>;

type UseMarkDoneTodayMutationProps = UseMutationOptions<
  HabitResponse,
  unknown,
  { habitId: number }
>;

type UseToggleDayMutationProps = UseMutationOptions<
  HabitResponse,
  unknown,
  { habitId: number; dayKey: keyof HabitResponse['last7Days'] }
>;

const formatTodayKey = () => {
  const today = new Date();
  const y = today.getFullYear();
  const m = `${today.getMonth() + 1}`.padStart(2, '0');
  const d = `${today.getDate()}`.padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const getIsoDateForDayKeyInCurrentWeek = (dayKey: keyof HabitResponse['last7Days']) => {
  const today = new Date();
  const jsToday = today.getDay(); // 0-6 (Sun-Sat)
  const dayOrder: (keyof HabitResponse['last7Days'])[] = [
    'Mon',
    'Tue',
    'Wed',
    'Thu',
    'Fri',
    'Sat',
    'Sun',
  ];
  const todayKey = dayOrder[(jsToday + 6) % 7]; // map JS Sunday=0 to our Mon-first order
  const todayPos = dayOrder.indexOf(todayKey);
  const targetPos = dayOrder.indexOf(dayKey);
  const diff = targetPos - todayPos; // negative or 0 for past/ today, positive for future

  const targetDate = new Date(today);
  targetDate.setDate(today.getDate() + diff);

  const y = targetDate.getFullYear();
  const m = `${targetDate.getMonth() + 1}`.padStart(2, '0');
  const d = `${targetDate.getDate()}`.padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const readHabitsFromStorage = (): HabitResponse[] | null => {
  return saveLocalStorage.getItem(HABITS_STORAGE_KEY as any) as HabitResponse[] | null;
};

const writeHabitsToStorage = (habits: HabitResponse[]) => {
  saveLocalStorage.setItem(HABITS_STORAGE_KEY as any, habits);
};

export const useAddHabitMutation = (params: UseAddHabitMutationProps = {}) => {
  return useMutation<HabitResponse, unknown, { request: HabitRequest }>({
    mutationFn: async ({ request }) => {
      await new Promise(resolve => setTimeout(resolve, 300));

      const created: HabitResponse = {
        ...habitResponse,
        ...request,
        habitId: Date.now(),
        createdAt: new Date().toISOString(),
        currentStreak: 0,
        bestStreak: 0,
        completionRate: 0,
        targetPerWeek: request.targetPerWeek ?? 7,
        completedThisWeek: 0,
        last7Days: {
          Mon: false,
          Tue: false,
          Wed: false,
          Thu: false,
          Fri: false,
          Sat: false,
          Sun: false,
        },
        isCompletedToday: false,
      };

      const current = readHabitsFromStorage() ?? [];
      const next = [...current, created];
      writeHabitsToStorage(next);

      return created;
    },
    ...params,
  });
};

export const useUpdateHabitMutation = (params: UseUpdateHabitMutationProps = {}) => {
  return useMutation<HabitResponse, unknown, { habitId: number; changes: Partial<HabitResponse> }>({
    mutationFn: async ({ habitId, changes }) => {
      await new Promise(resolve => setTimeout(resolve, 200));

      const current = readHabitsFromStorage() ?? [];
      const next = current.map(h => (h.habitId === habitId ? { ...h, ...changes } : h));
      writeHabitsToStorage(next);

      const updated = next.find(h => h.habitId === habitId);
      if (!updated) {
        throw new Error('Habit not found after update');
      }
      return updated;
    },
    ...params,
  });
};

export const useDeleteHabitMutation = (params: UseDeleteHabitMutationProps = {}) => {
  return useMutation<number, unknown, { habitId: number }>({
    mutationFn: async ({ habitId }) => {
      await new Promise(resolve => setTimeout(resolve, 150));

      const current = readHabitsFromStorage() ?? [];
      const next = current.filter(h => h.habitId !== habitId);
      writeHabitsToStorage(next);

      return habitId;
    },
    ...params,
  });
};

export const useMarkDoneTodayMutation = (params: UseMarkDoneTodayMutationProps = {}) => {
  return useMutation<HabitResponse, unknown, { habitId: number }>({
    mutationFn: async ({ habitId }) => {
      await new Promise(resolve => setTimeout(resolve, 200));

      const current = readHabitsFromStorage() ?? [];
      const today = new Date().getDay();
      const dayKey = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][
        today
      ] as keyof HabitResponse['last7Days'];

      const next = current.map(h => {
        if (h.habitId !== habitId) return h;

        const currentValue = h.last7Days?.[dayKey] ?? false;
        const toggled = !currentValue;
        const last7Days = { ...h.last7Days, [dayKey]: toggled } as HabitResponse['last7Days'];
        const todayIsoKey = formatTodayKey();
        const completionHistory = {
          ...(h.completionHistory ?? {}),
          [todayIsoKey]: toggled,
        };

        let completedThisWeek = h.completedThisWeek ?? 0;
        if (toggled) {
          completedThisWeek = completedThisWeek + 1;
        } else {
          completedThisWeek = Math.max(0, completedThisWeek - 1);
        }

        const target = h.targetPerWeek ?? 7;
        const completionRate = target > 0 ? Math.round((completedThisWeek / target) * 100) : 0;

        const dayOrder: (keyof HabitResponse['last7Days'])[] = [
          'Mon',
          'Tue',
          'Wed',
          'Thu',
          'Fri',
          'Sat',
          'Sun',
        ];
        const todayIndexInWeek = dayOrder.indexOf(dayKey);
        let currentStreak = 0;
        if (toggled) {
          for (let i = todayIndexInWeek; i >= 0; i -= 1) {
            const key = dayOrder[i];
            if (last7Days[key]) {
              currentStreak += 1;
            } else {
              break;
            }
          }
        } else {
          currentStreak = 0;
        }

        const lifetimeBestStreak = Math.max(h.lifetimeBestStreak ?? 0, currentStreak);
        const bestStreak = currentStreak;

        return {
          ...h,
          isCompletedToday: toggled,
          last7Days,
          completedThisWeek,
          completionRate,
          currentStreak,
          bestStreak,
          lifetimeBestStreak,
          completionHistory,
        };
      });

      writeHabitsToStorage(next);

      const updated = next.find(h => h.habitId === habitId);
      if (!updated) {
        throw new Error('Habit not found after markDoneToday');
      }
      return updated;
    },
    ...params,
  });
};

export const useToggleDayMutation = (params: UseToggleDayMutationProps = {}) => {
  return useMutation<
    HabitResponse,
    unknown,
    { habitId: number; dayKey: keyof HabitResponse['last7Days'] }
  >({
    mutationFn: async ({ habitId, dayKey }) => {
      await new Promise(resolve => setTimeout(resolve, 150));

      const current = readHabitsFromStorage() ?? [];

      const next = current.map(h => {
        if (h.habitId !== habitId) return h;

        const currentValue = h.last7Days?.[dayKey] ?? false;
        const toggled = !currentValue;
        const last7Days = { ...h.last7Days, [dayKey]: toggled } as HabitResponse['last7Days'];

        let completedThisWeek = h.completedThisWeek ?? 0;
        if (toggled) {
          completedThisWeek = completedThisWeek + 1;
        } else {
          completedThisWeek = Math.max(0, completedThisWeek - 1);
        }
        const target = h.targetPerWeek ?? 7;
        const completionRate = target > 0 ? Math.round((completedThisWeek / target) * 100) : 0;

        const today = new Date().getDay();
        const todayKey = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][
          today
        ] as keyof HabitResponse['last7Days'];
        const isCompletedToday = dayKey === todayKey ? toggled : (h.isCompletedToday ?? false);
        const dayIsoKey = getIsoDateForDayKeyInCurrentWeek(dayKey);
        const completionHistory = {
          ...(h.completionHistory ?? {}),
          [dayIsoKey]: toggled,
        };

        let currentStreak = h.currentStreak ?? 0;
        let bestStreak = h.bestStreak ?? 0;
        let lifetimeBestStreak = h.lifetimeBestStreak ?? bestStreak;
        if (dayKey === todayKey) {
          const dayOrder: (keyof HabitResponse['last7Days'])[] = [
            'Mon',
            'Tue',
            'Wed',
            'Thu',
            'Fri',
            'Sat',
            'Sun',
          ];
          const todayIndexInWeek = dayOrder.indexOf(todayKey);
          currentStreak = 0;
          if (toggled) {
            for (let i = todayIndexInWeek; i >= 0; i -= 1) {
              const key = dayOrder[i];
              if (last7Days[key]) {
                currentStreak += 1;
              } else {
                break;
              }
            }
          }
          lifetimeBestStreak = Math.max(lifetimeBestStreak, currentStreak);
          bestStreak = currentStreak;
        }

        return {
          ...h,
          last7Days,
          completedThisWeek,
          completionRate,
          isCompletedToday,
          currentStreak,
          bestStreak,
          lifetimeBestStreak,
          completionHistory,
        };
      });

      writeHabitsToStorage(next);

      const updated = next.find(h => h.habitId === habitId);
      if (!updated) {
        throw new Error('Habit not found after toggleDay');
      }
      return updated;
    },
    ...params,
  });
};

export const useHabits = () => {
  const [habits, setHabits] = useState<HabitResponse[]>([]);

  useEffect(() => {
    const stored = readHabitsFromStorage();

    if (stored && Array.isArray(stored) && stored.length > 0) {
      setHabits(stored);
    } else {
      setHabits(mockHabits);
      writeHabitsToStorage(mockHabits);
    }
  }, []);

  return { habits, setHabits };
};
