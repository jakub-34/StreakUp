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
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

interface JoinChallengeModalProps {
  open: boolean;
  onClose: () => void;
  onJoin: (link: string) => Promise<void>;
}

export const JoinChallengeModal = ({ open, onClose, onJoin }: JoinChallengeModalProps) => {
  const { t } = useTranslation();
  const [challengeLink, setChallengeLink] = useState('');
  const [isJoining, setIsJoining] = useState(false);

  const handleSubmit = async () => {
    if (!challengeLink.trim()) return;

    setIsJoining(true);
    try {
      await onJoin(challengeLink.trim());
      setChallengeLink('');
    } catch (error) {
      setChallengeLink('');
    } finally {
      setIsJoining(false);
    }
  };

  const handleClose = () => {
    setChallengeLink('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" fontWeight={600}>
          {t('common:modal.joinChallenge.title', 'Join Challenge')}
        </Typography>
        <IconButton onClick={handleClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent sx={{ pt: 1.5, pb: 3 }}>
        <Box display="flex" flexDirection="column" gap={3}>
          <Box>
            <Typography variant="subtitle2" mb={1}>
              {t('common:modal.joinChallenge.link', 'Challenge Link')}
            </Typography>
            <TextField
              fullWidth
              placeholder={t(
                'common:modal.joinChallenge.linkPlaceholder',
                'e.g., https://streakup.app/invite/abc123xyz'
              )}
              value={challengeLink}
              onChange={e => setChallengeLink(e.target.value)}
              variant="outlined"
              size="small"
              autoFocus
            />
          </Box>

          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 1.5, borderRadius: 1, py: 1.5, textTransform: 'none', fontSize: 16 }}
            onClick={handleSubmit}
            disabled={!challengeLink.trim() || isJoining}
          >
            {isJoining
              ? t('common:modal.joinChallenge.joining', 'Joining...')
              : t('common:modal.joinChallenge.submit', 'Join Challenge')}
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default JoinChallengeModal;
