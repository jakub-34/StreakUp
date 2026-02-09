import {
  Box,
  Modal,
  Switch,
  FormControlLabel,
  Typography,
  Avatar,
  Divider,
  Button,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useThemeMode } from '../../context/theme/ThemeModeContext';
import { useAuth } from '../../context/auth';
import { Routes } from '../../constants/routes';

interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
}

const modalStyle = {
  position: 'absolute' as const,
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  bgcolor: 'background.paper',
  color: 'text.primary',
  boxShadow: 24,
  p: 4,
  minWidth: 320,
  maxWidth: 400,
  borderRadius: 2,
};

export const ProfileModal: React.FC<ProfileModalProps> = ({ open, onClose }) => {
  const { t } = useTranslation();
  const { mode, toggleMode } = useThemeMode();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const isDark = mode === 'dark';

  const getUserInitial = (): string => {
    if (!user?.name) return '?';
    return user.name.trim().charAt(0).toUpperCase();
  };

  const handleSignOut = () => {
    signOut();
    onClose();
    navigate(Routes.AUTH);
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={modalStyle}>
        <Typography variant="h6" mb={3} fontWeight={600}>
          {t('page:profile.title', 'Profile')}
        </Typography>

        <Box display="flex" flexDirection="column" alignItems="center" mb={3}>
          <Avatar
            sx={{
              width: 80,
              height: 80,
              fontSize: 32,
              fontWeight: 'bold',
              bgcolor: 'primary.main',
              mb: 2,
            }}
          >
            {getUserInitial()}
          </Avatar>
          <Typography variant="h6" fontWeight={600} mb={0.5}>
            {user?.name || t('page:profile.unknownUser', 'Unknown User')}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {user?.email || ''}
          </Typography>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Box mb={2}>
          <FormControlLabel
            control={<Switch checked={isDark} onChange={toggleMode} />}
            label={t('page:profile.themeToggle', 'Dark mode')}
            sx={{ width: '100%', m: 0 }}
          />
        </Box>

        <Button
          variant="outlined"
          color="error"
          fullWidth
          onClick={handleSignOut}
          sx={{ mt: 2, textTransform: 'none', py: 1.5 }}
        >
          {t('page:profile.signOut', 'Sign Out')}
        </Button>
      </Box>
    </Modal>
  );
};
