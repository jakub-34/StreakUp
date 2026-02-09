import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { HabitResponse } from '../../context/habit/types';
import { useCreateChallengeMutation } from '../../context/challenge/hooks';
import { Challenge } from '../../context/challenge/types';

interface ChallengeModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: (challenge: Challenge) => void;
  habits?: HabitResponse[];
}

export const ChallengeModal = ({ open, onClose, onSuccess, habits = [] }: ChallengeModalProps) => {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedHabitId, setSelectedHabitId] = useState<string>('');
  const [isPrivate, setIsPrivate] = useState<boolean>(false);

  const createChallengeMutation = useCreateChallengeMutation({
    onSuccess: data => {
      onSuccess(data);
      setName('');
      setDescription('');
      setSelectedHabitId('');
      setIsPrivate(false);
      onClose();
    },
  });

  const handleSubmit = () => {
    if (!name.trim() || !selectedHabitId) return;

    createChallengeMutation.mutate({
      request: {
        name: name.trim(),
        description: description.trim(),
        habitId: Number(selectedHabitId),
        isPublic: !isPrivate,
      },
    });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" fontWeight={600}>
          {t('common:modal.challenge.title', 'Create a New Challenge')}
        </Typography>
        <IconButton onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ pt: 1.5, pb: 3 }}>
        <Box display="flex" flexDirection="column" gap={3}>
          <Box>
            <Typography variant="subtitle2" mb={1}>
              {t('common:modal.challenge.name', 'Challenge Name')}
            </Typography>
            <TextField
              fullWidth
              placeholder={t(
                'common:modal.challenge.namePlaceholder',
                'e.g., Morning Exercise Challenge'
              )}
              value={name}
              onChange={e => setName(e.target.value)}
              variant="outlined"
              size="small"
            />
          </Box>

          <Box>
            <Typography variant="subtitle2" mb={1}>
              {t('common:modal.challenge.description', 'Description (optional)')}
            </Typography>
            <TextField
              fullWidth
              placeholder={t(
                'common:modal.challenge.descriptionPlaceholder',
                'Why is this challenge important to you?'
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
              {t('common:modal.challenge.habit', 'Select Habit')}
            </Typography>
            <FormControl fullWidth size="small">
              <InputLabel>
                {t(
                  'common:modal.challenge.habitPlaceholder',
                  'Choose a habit to create a challenge for...'
                )}
              </InputLabel>
              <Select
                value={selectedHabitId}
                onChange={e => setSelectedHabitId(e.target.value)}
                label={t(
                  'common:modal.challenge.habitPlaceholder',
                  'Choose a habit to create a challenge for...'
                )}
              >
                {habits.map(habit => (
                  <MenuItem key={habit.habitId} value={habit.habitId}>
                    {habit.emoji} {habit.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          <Box>
            <Typography variant="subtitle2" mb={1}>
              {t('common:modal.challenge.visibility', 'Visibility')}
            </Typography>
            <Box display="flex" gap={1.5}>
              <Button
                fullWidth
                variant={!isPrivate ? 'contained' : 'outlined'}
                onClick={() => setIsPrivate(false)}
                sx={{ textTransform: 'none', py: 1 }}
              >
                {t('common:modal.challenge.public', 'Public')}
              </Button>
              <Button
                fullWidth
                variant={isPrivate ? 'contained' : 'outlined'}
                onClick={() => setIsPrivate(true)}
                sx={{ textTransform: 'none', py: 1 }}
              >
                {t('common:modal.challenge.private', 'Private')}
              </Button>
            </Box>

            {isPrivate && (
              <Box mt={2}>
                <Typography variant="subtitle2" mb={1}>
                  {t('common:modal.challenge.inviteLink', 'Invite Link')}
                </Typography>
                <TextField
                  fullWidth
                  value="https://streakup.app/invite/abc123xyz"
                  InputProps={{
                    readOnly: true,
                  }}
                  variant="outlined"
                  size="small"
                />
                <Typography variant="subtitle2" mb={1}>
                  {t(
                    'common:modal.challenge.visibilityInfo',
                    'Store this link securely to invite others!'
                  )}
                </Typography>
              </Box>
            )}
          </Box>

          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 1.5, borderRadius: 1, py: 1.5, textTransform: 'none', fontSize: 16 }}
            onClick={handleSubmit}
            disabled={!name.trim() || !selectedHabitId || createChallengeMutation.isPending}
          >
            {createChallengeMutation.isPending
              ? t('common:modal.challenge.creating', 'Creating...')
              : t('common:modal.challenge.submit', 'Create Challenge')}
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default ChallengeModal;
