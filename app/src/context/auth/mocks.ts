import type { User } from './types';

export const MOCK_USERS: User[] = [
  {
    id: '1',
    email: 'user1@example.com',
    name: 'John Doe',
    createdAt: new Date().toISOString(),
  },
];

export const MOCK_PASSWORDS: Record<string, string> = {
  'user1@example.com': 'password123',
};
