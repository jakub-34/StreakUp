import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useMemo, useState } from 'react';

import HabitCard from '../components/cards/HabitCard';
import { AnnouncementBanner } from '../components/common/AnnouncementBanner';
import {
  useDeleteHabitMutation,
  useMarkDoneTodayMutation,
  useUpdateHabitMutation,
  useToggleDayMutation,
} from '../context/habit/hooks';
import { HabitResponse } from '../context/habit/types';
import { FilterBar } from '../components/filters/FilterBar';
import HabitCalendarModal from '../components/modal/HabitCalendarModal';
import HabitModal from '../components/modal/HabitModal';

export type HabitFilterMode = 'all' | 'done' | 'not-done';

type HabitPageProps = {
  habits: HabitResponse[];
  setHabits: React.Dispatch<React.SetStateAction<HabitResponse[]>>;
};

const HabitPage: React.FC<HabitPageProps> = ({ habits, setHabits }) => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [filterDone, setFilterDone] = useState<HabitFilterMode>('all');
  const [selectedHabit, setSelectedHabit] = useState<HabitResponse | null>(null);
  const [editingHabit, setEditingHabit] = useState<HabitResponse | null>(null);
  const [habitToDelete, setHabitToDelete] = useState<HabitResponse | null>(null);
  const deleteHabitMutation = useDeleteHabitMutation({
    onSuccess: deletedId => setHabits(prev => prev.filter(h => h.habitId !== deletedId)),
  });
  const markDoneTodayMutation = useMarkDoneTodayMutation({
    onSuccess: updated =>
      setHabits(prev => prev.map(h => (h.habitId === updated.habitId ? updated : h))),
  });
  const toggleDayMutation = useToggleDayMutation({
    onSuccess: updated =>
      setHabits(prev => prev.map(h => (h.habitId === updated.habitId ? updated : h))),
  });
  const updateHabitMutation = useUpdateHabitMutation({
    onSuccess: updated =>
      setHabits(prev => prev.map(h => (h.habitId === updated.habitId ? updated : h))),
  });
  const habitModes = [
    { value: 'all', label: t('filter:habit.mode.all', 'All') },
    { value: 'done', label: t('filter:habit.mode.done', 'Done') },
    { value: 'not-done', label: t('filter:habit.mode.notDone', 'Not done') },
  ] as const;

  const filteredHabits = useMemo(() => {
    const term = search.trim().toLowerCase();
    return habits
      .filter(habit => {
        const matchesSearch = term.length === 0 || habit.name.toLowerCase().includes(term);
        if (!matchesSearch) return false;

        if (filterDone === 'done') return habit.isCompletedToday;
        if (filterDone === 'not-done') return !habit.isCompletedToday;
        return true;
      })
      .sort((a, b) => {
        if (a.isCompletedToday === b.isCompletedToday) {
          return a.name.localeCompare(b.name);
        }
        return a.isCompletedToday ? -1 : 1;
      });
  }, [habits, search, filterDone]);

  return (
    <Box margin={1}>
      <Box marginY={2}>
        <AnnouncementBanner
          icon={'💡'}
          text={t('page:habit.announcementBanner.text')}
          backgroundColor="#c8e6c9"
        />
      </Box>
      <FilterBar<HabitFilterMode>
        value={{ search, mode: filterDone }}
        onChange={next => {
          setSearch(next.search);
          setFilterDone(next.mode);
        }}
        searchLabel={t('filter:habit.search.label', 'Search habits')}
        searchPlaceholder={t('filter:habit.search.placeholder', 'Type habit name...')}
        modes={habitModes}
      />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: 3,
        }}
      >
        {filteredHabits.map(habit => (
          <HabitCard
            key={habit.habitId}
            title={habit.name}
            description={habit.description}
            emoji={habit.emoji}
            color={habit.color}
            isCompletedToday={habit.isCompletedToday}
            currentStreak={habit.currentStreak}
            bestStreak={habit.bestStreak}
            completionRate={habit.completionRate}
            targetPerWeek={habit.targetPerWeek}
            completedThisWeek={habit.completedThisWeek}
            last7Days={habit.last7Days}
            onDelete={() => setHabitToDelete(habit)}
            onEdit={() => setEditingHabit(habit)}
            onMarkDone={() => markDoneTodayMutation.mutate({ habitId: habit.habitId })}
            onDayClick={day => toggleDayMutation.mutate({ habitId: habit.habitId, dayKey: day })}
            onOpenCalendar={() => setSelectedHabit(habit)}
          />
        ))}
      </Box>
      <HabitCalendarModal
        open={Boolean(selectedHabit)}
        onClose={() => setSelectedHabit(null)}
        habit={selectedHabit}
      />
      {editingHabit && (
        <HabitModal
          open={Boolean(editingHabit)}
          onClose={() => setEditingHabit(null)}
          initialHabit={editingHabit}
          mode="edit"
          onSubmit={values => {
            updateHabitMutation.mutate({
              habitId: editingHabit.habitId,
              changes: {
                name: values.name,
                description: values.description,
                emoji: values.emoji,
                color: values.color,
                targetPerWeek: values.targetPerWeek,
              },
            });
          }}
        />
      )}
      <Dialog open={Boolean(habitToDelete)} onClose={() => setHabitToDelete(null)}>
        <DialogTitle>{t('common:modal.confirmDelete.title', 'Delete habit')}</DialogTitle>
        <DialogContent>
          <Typography variant="body2">
            {t(
              'common:modal.confirmDelete.description',
              'Are you sure you want to delete this habit? This action cannot be undone.'
            )}
            {habitToDelete && (
              <>
                {' '}
                <strong>{habitToDelete.name}</strong>
              </>
            )}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setHabitToDelete(null)}>
            {t('common:modal.confirmDelete.cancel', 'Cancel')}
          </Button>
          <Button
            color="error"
            variant="contained"
            onClick={() => {
              if (!habitToDelete) return;
              deleteHabitMutation.mutate({ habitId: habitToDelete.habitId });
              setHabitToDelete(null);
            }}
          >
            {t('common:modal.confirmDelete.confirm', 'Delete')}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default HabitPage;
