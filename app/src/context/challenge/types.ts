export interface ChallengeParticipant {
  userId: number;
  name: string;
  avatar?: string;
  completions?: number;
}

export interface Challenge {
  challengeId: number;
  name: string;
  description: string;
  participantCount: number;
  participants: ChallengeParticipant[];
  habitId: number;
  isPublic: boolean;
  isJoined?: boolean;
  createdAt: string;
}

export interface ChallengeRequest {
  name: string;
  description: string;
  habitId: number;
  isPublic: boolean;
}
