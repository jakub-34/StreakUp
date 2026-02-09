import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { HabitRequest, HabitResponse } from '../../context/habit/types';
import { ColorsHabit } from '../../constants/colors';
import { Emojis } from '../../constants/emojis';

interface HabitModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (habit: HabitRequest) => void;
  initialHabit?: HabitResponse;
  mode?: 'create' | 'edit';
}

export const HabitModal = ({
  open,
  onClose,
  onSubmit,
  initialHabit,
  mode = 'create',
}: HabitModalProps) => {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [emoji, setEmoji] = useState<string>(Emojis[0]);
  const [color, setColor] = useState<string>(ColorsHabit[0]);

  const isEdit = mode === 'edit';

  useEffect(() => {
    if (!open) return;
    if (initialHabit) {
      setName(initialHabit.name ?? '');
      setDescription(initialHabit.description ?? '');
      setEmoji(initialHabit.emoji ?? Emojis[0]);
      setColor(initialHabit.color ?? ColorsHabit[0]);
    } else if (!isEdit) {
      setName('');
      setDescription('');
      setEmoji(Emojis[0]);
      setColor(ColorsHabit[0]);
    }
  }, [open, initialHabit, isEdit]);

  const handleSubmit = () => {
    if (!name.trim()) return;
    const payload: HabitRequest = {
      name: name.trim(),
      description: description.trim() || undefined,
      emoji,
      color,
    };

    if (!isEdit) {
      payload.currentStreak = 0;
      payload.bestStreak = 0;
      payload.completionRate = 0;
      payload.targetPerWeek = 7;
    }

    onSubmit(payload);

    if (!isEdit) {
      setName('');
      setDescription('');
      setEmoji(Emojis[0]);
      setColor(ColorsHabit[0]);
    }
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" fontWeight={600}>
          {isEdit
            ? t('common:modal.habit.editTitle', 'Edit Habit')
            : t('common:modal.habit.title', 'Create a New Habit')}
        </Typography>
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ pt: 1.5, pb: 3 }}>
        <Box display="flex" flexDirection="column" gap={3}>
          <Box>
            <Typography variant="subtitle2" mb={1}>
              {t('common:modal.habit.name', 'Habit Name')}
            </Typography>
            <TextField
              fullWidth
              placeholder={t('common:modal.habit.namePlaceholder', 'e.g., Morning Exercise')}
              value={name}
              onChange={e => setName(e.target.value)}
              variant="outlined"
              size="small"
            />
          </Box>

          <Box>
            <Typography variant="subtitle2" mb={1}>
              {t('common:modal.habit.description', 'Description (optional)')}
            </Typography>
            <TextField
              fullWidth
              placeholder={t(
                'common:modal.habit.descriptionPlaceholder',
                'What does this habit involve?'
              )}
              value={description}
              onChange={e => setDescription(e.target.value)}
              multiline
              minRows={3}
              variant="outlined"
            />
          </Box>

          <Box>
            <Typography variant="subtitle2" mb={1}>
              {t('common:modal.habit.icon', 'Choose an Icon')}
            </Typography>
            <Box display="flex" flexWrap="wrap" gap={1.5}>
              {Emojis.map(e => (
                <Button
                  key={e}
                  variant={emoji === e ? 'outlined' : 'text'}
                  sx={{
                    minWidth: 52,
                    height: 52,
                    borderColor: emoji === e ? '#000' : 'transparent',
                  }}
                  onClick={() => setEmoji(e)}
                >
                  <span style={{ fontSize: 24 }}>{e}</span>
                </Button>
              ))}
            </Box>
          </Box>

          <Box>
            <Typography variant="subtitle2" mb={1}>
              {t('common:modal.habit.color', 'Choose a Color')}
            </Typography>
            <Box display="flex" flexWrap="wrap" gap={1.5}>
              {ColorsHabit.map(c => (
                <Box
                  key={c}
                  onClick={() => setColor(c)}
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: 1,
                    cursor: 'pointer',
                    bgcolor: c,
                    outline: color === c ? '3px solid #000' : 'none',
                  }}
                />
              ))}
            </Box>
          </Box>
          <Button
            variant="contained"
            fullWidth
            sx={{ mt: 1.5, borderRadius: 1, py: 1.5, textTransform: 'none', fontSize: 16 }}
            onClick={handleSubmit}
            disabled={!name.trim()}
          >
            {isEdit
              ? t('common:modal.habit.save', 'Save changes')
              : t('common:modal.habit.submit', 'Create Habit')}
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default HabitModal;
