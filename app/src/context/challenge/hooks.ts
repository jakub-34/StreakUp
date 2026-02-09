import { useState } from 'react';
import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import { Challenge, ChallengeRequest } from './types';
import { mockChallenges } from './mocks';

type UseCreateChallengeMutationProps = UseMutationOptions<
  Challenge,
  unknown,
  { request: ChallengeRequest }
>;

export const useCreateChallengeMutation = (params: UseCreateChallengeMutationProps = {}) => {
  return useMutation<Challenge, unknown, { request: ChallengeRequest }>({
    mutationFn: async ({ request }) => {
      await new Promise(resolve => setTimeout(resolve, 300));

      const created: Challenge = {
        challengeId: Date.now(),
        name: request.name,
        description: request.description,
        habitId: request.habitId,
        isPublic: request.isPublic,
        participantCount: 1,
        participants: [{ userId: 1, name: 'John Doe', completions: 6 }],
        isJoined: true,
        createdAt: new Date().toISOString(),
      };

      return created;
    },
    ...params,
  });
};

export const useChallenges = () => {
  const [challenges, setChallenges] = useState<Challenge[]>(mockChallenges);

  const createChallenge = (newChallenge: Challenge) => {
    setChallenges(prevChallenges => [newChallenge, ...prevChallenges]);
  };

  const joinChallenge = (challengeId: number) => {
    setChallenges(prevChallenges =>
      prevChallenges.map(challenge =>
        challenge.challengeId === challengeId ? { ...challenge, isJoined: true } : challenge
      )
    );
  };

  const leaveChallenge = (challengeId: number) => {
    setChallenges(prevChallenges =>
      prevChallenges.map(challenge =>
        challenge.challengeId === challengeId ? { ...challenge, isJoined: false } : challenge
      )
    );
  };

  const joinChallengeByLink = (link: string): { newChallenge: Challenge; newHabit: any } => {
    // Validate challenge link format
    const linkPattern = /^https:\/\/streakup\.app\/invite\/[a-zA-Z0-9]+$/;

    if (!linkPattern.test(link)) {
      throw new Error('Invalid challenge link');
    }

    // Create the Meditation habit
    const newHabit = {
      habitId: 999,
      name: 'Meditation',
      description: 'Practice mindfulness meditation',
      emoji: '🧘',
      color: '#FF6B9D',
      currentStreak: 0,
      bestStreak: 0,
      lifetimeBestStreak: 0,
      completionRate: 0,
      targetPerWeek: 7,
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
      createdAt: '2024-01-04T10:00:00.000Z',
      completionHistory: {},
    };

    // Create a new challenge from the invite link
    const newChallenge: Challenge = {
      challengeId: Date.now(),
      name: 'Meditation Mastery Challenge',
      description: 'Join us for 30 days of daily meditation practice',
      participantCount: 4,
      participants: [
        { userId: 101, name: 'Emma Wilson', completions: 25 },
        { userId: 102, name: 'Oliver Smith', completions: 22 },
        { userId: 103, name: 'Sophie Brown', completions: 20 },
        { userId: 1, name: 'John Doe', completions: 0 },
      ],
      habitId: 999,
      isPublic: true,
      isJoined: true,
      createdAt: new Date().toISOString(),
    };

    createChallenge(newChallenge);

    return { newChallenge, newHabit };
  };

  const filterChallenges = (search: string, mode: 'joined' | 'public'): Challenge[] => {
    return challenges.filter(challenge => {
      // Filter by search text
      const matchesSearch =
        search === '' ||
        challenge.name.toLowerCase().includes(search.toLowerCase()) ||
        challenge.description.toLowerCase().includes(search.toLowerCase());

      // Filter by mode
      const matchesMode =
        mode === 'joined'
          ? challenge.isJoined === true
          : challenge.isPublic === true && challenge.isJoined !== true;

      return matchesSearch && matchesMode;
    });
  };

  return {
    challenges,
    createChallenge,
    joinChallenge,
    leaveChallenge,
    joinChallengeByLink,
    filterChallenges,
  };
};
