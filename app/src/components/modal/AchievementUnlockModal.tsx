import { Modal, Box, Typography, Button } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { Achievement } from '../../context/achievement/types';

interface AchievementUnlockModalProps {
  open: boolean;
  onClose: () => void;
  achievement: Achievement | null;
}

const modalStyle = {
  position: 'absolute' as const,
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  bgcolor: 'background.paper',
  color: 'text.primary',
  boxShadow: 24,
  borderRadius: 3,
  p: 0,
  outline: 'none',
  maxWidth: 400,
  width: '90%',
};

export const AchievementUnlockModal: React.FC<AchievementUnlockModalProps> = ({
  open,
  onClose,
  achievement,
}) => {
  if (!achievement) return null;

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={modalStyle}>
        {/* Header with colored background */}
        <Box
          sx={{
            bgcolor: alpha(achievement.color, 0.15),
            p: 4,
            textAlign: 'center',
            borderTopLeftRadius: 3,
            borderTopRightRadius: 3,
          }}
        >
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 80,
              height: 80,
              borderRadius: '50%',
              bgcolor: alpha(achievement.color, 0.2),
              mb: 2,
              '& svg': {
                fontSize: 48,
                color: achievement.color,
              },
            }}
          >
            {achievement.icon}
          </Box>
          <Typography
            variant="h4"
            component="div"
            sx={{
              fontWeight: 700,
              color: achievement.color,
              mb: 1,
            }}
          >
            Achievement Unlocked!
          </Typography>
        </Box>

        {/* Content */}
        <Box sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h5" component="div" sx={{ fontWeight: 600, mb: 1 }}>
            {achievement.title}
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            {achievement.description}
          </Typography>
          <Button
            variant="contained"
            onClick={onClose}
            sx={{
              bgcolor: achievement.color,
              '&:hover': {
                bgcolor: achievement.color,
                opacity: 0.9,
              },
              px: 4,
              py: 1.5,
              borderRadius: 2,
            }}
          >
            Awesome!
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};
