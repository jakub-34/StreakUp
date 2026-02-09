import {
  Card,
  Box,
  Typography,
  Button,
  IconButton,
  Chip,
  Avatar,
  Stack,
  LinearProgress,
} from '@mui/material';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import { useTranslation } from 'react-i18next';
import { ColorsTheme } from '../../constants/colors';
import type { HabitLast7Days, HabitWeekday } from '../../context/habit/types';

const daysOrder = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
type Day = HabitWeekday;

interface HabitCardProps {
  title?: string;
  description?: string;
  emoji?: string;
  color?: string;
  isCompletedToday?: boolean;
  currentStreak?: number;
  bestStreak?: number;
  completionRate?: number;
  targetPerWeek?: number;
  completedThisWeek?: number;
  last7Days?: HabitLast7Days;
  footerText?: string;
  onMarkDone?: () => void;
  onDelete?: () => void;
  onEdit?: () => void;
  onDayClick?: (day: Day) => void;
  onOpenCalendar?: () => void;
}

function HabitCard({
  title = 'Morning Exercise',
  description = 'Go to the gym or workout at home',
  emoji = '💪',
  color = '#FF6B6B',
  isCompletedToday = false,
  currentStreak = 10,
  bestStreak = 10,
  completionRate = 57,
  targetPerWeek = 7,
  completedThisWeek = 4,
  last7Days = {
    Mon: true,
    Tue: true,
    Wed: false,
    Thu: false,
    Fri: true,
    Sat: true,
    Sun: false,
  },
  footerText = 'Keep it going! 🚀',
  onMarkDone,
  onDelete,
  onEdit,
  onDayClick,
  onOpenCalendar,
}: HabitCardProps) {
  const { t } = useTranslation();
  const progress = Math.min(100, Math.round((completedThisWeek / targetPerWeek) * 100));

  const handleMarkDone = () => {
    if (onMarkDone) onMarkDone();
  };

  const handleDelete = () => {
    if (onDelete) onDelete();
  };

  const handleEdit = () => {
    if (onEdit) onEdit();
  };

  const handleDayClick = (day: Day) => {
    if (onDayClick) onDayClick(day);
  };

  const handleOpenCalendar = () => {
    if (onOpenCalendar) onOpenCalendar();
  };

  const stats: Array<{
    key: 'current' | 'best' | 'rate';
    label: React.ReactNode;
    value: number;
    suffix: string;
    isPercent?: boolean;
  }> = [
    {
      key: 'current',
      label: (
        <Typography
          variant="body2"
          sx={{
            color: 'text.secondary',
            display: 'flex',
            justifyContent: 'center',
            gap: 0.5,
          }}
        >
          <span role="img" aria-label="streak">
            🔥
          </span>
          {t('common:cards.habit.current')}
        </Typography>
      ),
      value: currentStreak,
      suffix: t('common:cards.habit.days'),
    },
    {
      key: 'best',
      label: (
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {t('common:cards.habit.best')}
        </Typography>
      ),
      value: bestStreak,
      suffix: t('common:cards.habit.days'),
    },
    {
      key: 'rate',
      label: (
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {t('common:cards.habit.rate')}
        </Typography>
      ),
      value: completionRate,
      suffix: t('common:cards.habit.done'),
      isPercent: true,
    },
  ];

  return (
    <Card
      elevation={6}
      sx={{
        maxWidth: 430,
        borderRadius: 1,
        px: 3,
        pt: 3,
        pb: 2.5,
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          pb: 2,
          borderBottom: '1px solid',
          borderColor: ColorsTheme.gray,
          mb: 3,
        }}
      >
        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <Avatar
            sx={{
              bgcolor: 'transparent',
              fontSize: 28,
              width: 40,
              height: 40,
            }}
          >
            {emoji}
          </Avatar>

          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {title}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 260, mt: 0.5 }}>
              {description}
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', gap: 1 }}>
          <IconButton
            size="small"
            onClick={handleEdit}
            aria-label="Edit habit"
            sx={{
              color: 'text.secondary',
              '&:hover': { bgcolor: ColorsTheme.gray, color: 'text.primary' },
            }}
          >
            <EditOutlinedIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            onClick={handleDelete}
            aria-label="Delete habit"
            sx={{
              color: 'text.secondary',
              '&:hover': { bgcolor: ColorsTheme.gray, color: 'text.primary' },
            }}
          >
            <DeleteOutlineIcon fontSize="small" />
          </IconButton>
        </Box>
      </Box>

      {/* Mark done button */}
      <Button
        fullWidth
        variant={isCompletedToday ? 'contained' : 'outlined'}
        onClick={handleMarkDone}
        sx={{
          borderRadius: 1,
          py: 1.7,
          mb: 3,
          textTransform: 'none',
          fontSize: 18,
          fontWeight: 500,
          bgcolor: isCompletedToday ? color : undefined,
          color: isCompletedToday ? 'common.white' : color,
          borderColor: isCompletedToday ? undefined : color,
        }}
      >
        {isCompletedToday
          ? t('common:cards.habit.completedToday', 'Completed Today! 🎉')
          : t('common:cards.habit.markDone')}
      </Button>

      {/* Stats */}
      <Stack direction="row" spacing={1.5} sx={{ mb: 3 }}>
        {stats.map(stat => (
          <Box
            key={stat.key}
            sx={{
              flex: 1,
              bgcolor: ColorsTheme.gray,
              borderRadius: 1,
              textAlign: 'center',
              p: 1.5,
            }}
          >
            {stat.label}
            <Typography variant="h5" sx={{ color: color, mt: 0.5 }}>
              {stat.value}
              {stat.isPercent && (
                <Typography component="span" variant="subtitle2" sx={{ fontSize: 14, ml: 0.3 }}>
                  %
                </Typography>
              )}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {stat.suffix}
            </Typography>
          </Box>
        ))}
      </Stack>

      {/* Weekly progress */}
      <Box sx={{ mb: 2.5 }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            mb: 1,
          }}
        >
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {t('common:cards.habit.weeklyProgress')}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {completedThisWeek}/{targetPerWeek} {t('common:cards.habit.days')}
          </Typography>
        </Box>

        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{
            height: 10,
            borderRadius: 999,
            bgcolor: ColorsTheme.gray,
            '& .MuiLinearProgress-bar': {
              borderRadius: 999,
              bgcolor: ColorsTheme.black,
            },
          }}
        />
      </Box>

      {/* Last 7 days */}
      <Box sx={{ mb: 2.5 }}>
        <Box
          onClick={handleOpenCalendar}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            mb: 1.2,
            cursor: 'pointer',
          }}
        >
          <CalendarTodayIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {t('common:cards.habit.last7Days')}
          </Typography>
        </Box>

        <Stack
          direction="row"
          useFlexGap
          sx={{ flexWrap: 'wrap', justifyContent: 'space-between' }}
        >
          {daysOrder.map((day, index) => {
            const done = last7Days[day] === true;
            const todayIndex = new Date().getDay();
            const dayOrder = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
            const todayKey = dayOrder[((todayIndex + 6) % 7) as number];
            const todayPos = dayOrder.indexOf(todayKey);
            const isFuture = index > todayPos;
            return (
              <Chip
                key={day}
                label={day}
                size="small"
                onClick={isFuture ? undefined : () => handleDayClick(day)}
                sx={{
                  borderRadius: 1,
                  minWidth: 0,
                  width: '12%',
                  justifyContent: 'center',
                  height: 42,
                  '& .MuiChip-label': {
                    px: 0,
                  },
                  bgcolor: done ? color : ColorsTheme.gray,
                  color: done ? 'common.white' : 'text.primary',
                  fontWeight: 500,
                  cursor: isFuture ? 'not-allowed' : 'pointer',
                  opacity: isFuture ? 0.5 : 1,
                }}
              />
            );
          })}
        </Stack>
      </Box>

      {/* Footer */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mt: 0.5,
        }}
      >
        <Button
          size="small"
          onClick={handleOpenCalendar}
          endIcon={<ExpandMoreIcon fontSize="small" />}
          sx={{
            textTransform: 'none',
            fontSize: 12,
            px: 1,
            minWidth: 0,
          }}
        >
          {t('common:cards.habit.showMore', 'Show more')}
        </Button>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {footerText}
        </Typography>
      </Box>
    </Card>
  );
}

export default HabitCard;
