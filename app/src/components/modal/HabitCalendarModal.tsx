import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
  useTheme,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { HabitResponse } from '../../context/habit/types';

export interface HabitCalendarModalProps {
  open: boolean;
  onClose: () => void;
  habit: HabitResponse | null;
}

const buildMonthMatrix = (date: Date) => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstOfMonth = new Date(year, month, 1);
  const lastOfMonth = new Date(year, month + 1, 0);

  const mapToMondayFirst = (jsDay: number) => (jsDay + 6) % 7;

  const startOffset = mapToMondayFirst(firstOfMonth.getDay());
  const totalDays = lastOfMonth.getDate();

  const cells: Array<{ date: Date | null }> = [];

  for (let i = 0; i < startOffset; i += 1) {
    cells.push({ date: null });
  }

  for (let d = 1; d <= totalDays; d += 1) {
    cells.push({ date: new Date(year, month, d) });
  }

  while (cells.length % 7 !== 0) {
    cells.push({ date: null });
  }

  const weeks: Array<Array<{ date: Date | null }>> = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }
  return weeks;
};

const formatDayKey = (date: Date) => {
  const y = date.getFullYear();
  const m = `${date.getMonth() + 1}`.padStart(2, '0');
  const d = `${date.getDate()}`.padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export const HabitCalendarModal: React.FC<HabitCalendarModalProps> = ({ open, onClose, habit }) => {
  const theme = useTheme();
  const { t } = useTranslation();

  const [referenceDate, setReferenceDate] = useState<Date>(() => new Date());

  useEffect(() => {
    if (open) {
      setReferenceDate(new Date());
    }
  }, [open, habit?.habitId]);

  const monthMatrix = buildMonthMatrix(referenceDate);
  const completedDates = habit?.completionHistory ?? {};

  const monthLabel = referenceDate.toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric',
  });

  const daysHeader = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const handlePrevMonth = () => {
    setReferenceDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setReferenceDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pr: 1,
        }}
      >
        <Box display="flex" alignItems="center" gap={1.5}>
          <CalendarTodayIcon fontSize="small" />
          <Box>
            <Typography variant="subtitle2" color="text.secondary">
              {habit?.name ?? t('page:habit.calendar.unknownHabit', 'Habit')}
            </Typography>
            <Typography variant="h6" fontWeight={600}>
              {t('page:habit.calendar.title', 'Monthly overview')}
            </Typography>
          </Box>
        </Box>
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ pt: 1.5, pb: 3 }}>
        <Typography variant="body2" color="text.secondary" mb={2}>
          {t('page:habit.calendar.description', 'See which days you completed this habit.')}
        </Typography>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 1.5,
          }}
        >
          <IconButton size="small" onClick={handlePrevMonth} aria-label="Previous month">
            <ChevronLeftIcon fontSize="small" />
          </IconButton>
          <Typography variant="subtitle2">{monthLabel}</Typography>
          <IconButton size="small" onClick={handleNextMonth} aria-label="Next month">
            <ChevronRightIcon fontSize="small" />
          </IconButton>
        </Box>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            mb: 1,
            gap: 0.5,
          }}
        >
          {daysHeader.map(day => (
            <Box key={day} sx={{ textAlign: 'center' }}>
              <Typography variant="caption" color="text.secondary">
                {day}
              </Typography>
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            gap: 0.5,
          }}
        >
          {monthMatrix.map((week, wi) =>
            week.map((cell, ci) => {
              const key = `${wi}-${ci}`;
              if (!cell.date) {
                return <Box key={key} sx={{ height: 36 }} />;
              }

              const dayNumber = cell.date.getDate();
              const dayKey = formatDayKey(cell.date);
              const isDone = Boolean(completedDates[dayKey]);

              return (
                <Box
                  key={key}
                  sx={{
                    height: 36,
                    borderRadius: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 13,
                    bgcolor: isDone ? theme.palette.primary.main : 'transparent',
                    color: isDone
                      ? theme.palette.getContrastText(theme.palette.primary.main)
                      : 'text.primary',
                    border: `1px solid ${theme.palette.divider}`,
                  }}
                >
                  {dayNumber}
                </Box>
              );
            })
          )}
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default HabitCalendarModal;
