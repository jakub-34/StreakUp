import { useMemo, useEffect, useState, useRef } from 'react';
import { Achievement } from './types';
import { HabitResponse } from '../habit/types';
import { HABITS_STORAGE_KEY, mockHabits } from '../habit/mocks';
import { saveLocalStorage } from '../storage/localStorage';

const UNLOCKED_ACHIEVEMENTS_KEY = 'unlocked_achievements';

const readHabitsFromStorage = (): HabitResponse[] => {
  const stored = saveLocalStorage.getItem(HABITS_STORAGE_KEY as any) as HabitResponse[] | null;
  if (stored && Array.isArray(stored) && stored.length > 0) {
    return stored;
  }
  return mockHabits;
};

const readUnlockedAchievements = (): Set<string> => {
  const stored = saveLocalStorage.getItem(UNLOCKED_ACHIEVEMENTS_KEY as any) as string[] | null;
  if (stored && Array.isArray(stored)) {
    return new Set(stored);
  }
  return new Set<string>();
};

const saveUnlockedAchievement = (achievementId: string) => {
  const unlocked = readUnlockedAchievements();
  unlocked.add(achievementId);
  saveLocalStorage.setItem(UNLOCKED_ACHIEVEMENTS_KEY as any, Array.from(unlocked));
};

const checkUnlockCondition = (
  achievement: Achievement,
  habits: HabitResponse[],
  permanentlyUnlocked: Set<string>
): 'Unlocked!' | 'Locked' => {
  if (permanentlyUnlocked.has(achievement.id)) {
    return 'Unlocked!';
  }

  if (!achievement.unlockCondition) {
    return achievement.status;
  }

  const { type, threshold } = achievement.unlockCondition;

  switch (type) {
    case 'habitCount':
      return habits.length >= threshold ? 'Unlocked!' : 'Locked';
    default:
      return achievement.status;
  }
};

export const useAchievements = (
  achievements: Achievement[]
): {
  achievements: Achievement[];
  newlyUnlocked: Achievement | null;
} => {
  const [habits, setHabits] = useState<HabitResponse[]>(readHabitsFromStorage());
  const [unlockedAchievements, setUnlockedAchievements] = useState<Set<string>>(
    readUnlockedAchievements()
  );
  const [newlyUnlocked, setNewlyUnlocked] = useState<Achievement | null>(null);
  const previousStatusesRef = useRef<Record<string, 'Unlocked!' | 'Locked'>>({});

  useEffect(() => {
    const interval = setInterval(() => {
      const updatedHabits = readHabitsFromStorage();
      setHabits(prevHabits => {
        if (updatedHabits.length !== prevHabits.length) {
          return updatedHabits;
        }
        return prevHabits;
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  const updatedAchievements = useMemo(() => {
    return achievements.map(achievement => {
      const status = checkUnlockCondition(achievement, habits, unlockedAchievements);
      return {
        ...achievement,
        status,
      };
    });
  }, [achievements, habits, unlockedAchievements]);

  // Detect newly unlocked achievements and save them permanently
  useEffect(() => {
    updatedAchievements.forEach(achievement => {
      const previousStatus = previousStatusesRef.current[achievement.id];
      const currentStatus = achievement.status;

      if (previousStatus && previousStatus === 'Locked' && currentStatus === 'Unlocked!') {
        // Save to localStorage so it stays unlocked forever
        saveUnlockedAchievement(achievement.id);
        setUnlockedAchievements(prev => new Set([...prev, achievement.id]));

        setNewlyUnlocked(achievement);
        setTimeout(() => {
          setNewlyUnlocked(null);
        }, 100);
      }

      previousStatusesRef.current[achievement.id] = currentStatus;
    });
  }, [updatedAchievements]);

  return {
    achievements: updatedAchievements,
    newlyUnlocked,
  };
};
