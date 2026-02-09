import { Achievement } from './types';
import StarBorderRoundedIcon from '@mui/icons-material/StarBorderRounded';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import FavoriteIcon from '@mui/icons-material/Favorite';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import { ColorsHabit, ColorsTheme } from '../../constants/colors';

export const mockAchievements: Achievement[] = [
  {
    id: '1',
    title: 'First Steps',
    description: 'Create your first habit',
    status: 'Unlocked!',
    icon: <StarBorderRoundedIcon />,
    color: ColorsHabit[0],
  },
  {
    id: '2',
    title: 'Week Warrior',
    description: 'Complete a habit for 7 days straight',
    status: 'Unlocked!',
    icon: <LocalFireDepartmentIcon />,
    color: ColorsHabit[1],
  },
  {
    id: '3',
    title: 'Month Master',
    description: 'Maintain a 30-day streak',
    status: 'Locked',
    icon: <EmojiEventsIcon />,
    color: ColorsHabit[2],
  },
  {
    id: '4',
    title: 'Perfect Week',
    description: 'Complete all habits for a full week',
    status: 'Locked',
    icon: <CheckCircleOutlineIcon />,
    color: ColorsHabit[3],
  },
  {
    id: '5',
    title: 'Rising Star',
    description: 'Improve your completion rate by 20%',
    status: 'Locked',
    icon: <TrendingUpIcon />,
    color: ColorsHabit[4],
  },
  {
    id: '6',
    title: 'Habit Hero',
    description: 'Create 5 different habits',
    status: 'Locked',
    icon: <FavoriteIcon />,
    color: ColorsHabit[5],
    unlockCondition: {
      type: 'habitCount',
      threshold: 5,
    },
  },
  {
    id: '7',
    title: 'Century Club',
    description: 'Reach 100 total completions',
    status: 'Locked',
    icon: <EmojiEventsIcon />,
    color: ColorsHabit[6],
  },
  {
    id: '8',
    title: 'Consistency King',
    description: 'Maintain a streak for 50 days',
    status: 'Locked',
    icon: <LocalFireDepartmentIcon />,
    color: ColorsHabit[7],
  },
  {
    id: '9',
    title: 'Dedication Master',
    description: 'Complete 200 total habit days',
    status: 'Locked',
    icon: <WorkspacePremiumIcon />,
    color: ColorsTheme.orange,
  },
];
