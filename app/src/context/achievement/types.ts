import { ReactElement } from 'react';

export type UnlockCondition = {
  type: 'habitCount';
  threshold: number;
};

export interface Achievement {
  id: string;
  title: string;
  description: string;
  status: 'Unlocked!' | 'Locked';
  icon: ReactElement;
  color: string;
  unlockCondition?: UnlockCondition;
}
