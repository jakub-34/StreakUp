import { Box, Button, IconButton, Stack, Typography, useTheme } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useTranslation } from 'react-i18next';

import { ColorsTheme } from '../../constants/colors';
import { useAuth } from '../../context/auth';

export type SectionId = 'home' | 'progress' | 'challenges' | 'achievements';

export interface HeaderProps {
  activeSection: SectionId;
  onChangeSection: (section: SectionId) => void;
  onOpenProfile: () => void;
  onOpenNewHabit: () => void;
}

const headerTabs: { id: SectionId }[] = [
  { id: 'home' },
  { id: 'challenges' },
  { id: 'achievements' },
];

const getTabLabel = (id: SectionId, t: (key: string) => string) => {
  switch (id) {
    case 'home':
      return t('common:header.home');
    case 'progress':
      return t('common:header.progress');
    case 'challenges':
      return t('common:header.challenges');
    case 'achievements':
      return t('common:header.achievements');
    default:
      return id;
  }
};

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onChangeSection,
  onOpenProfile,
  onOpenNewHabit,
}) => {
  const theme = useTheme();
  const { t } = useTranslation();
  const { user } = useAuth();
  const isDark = theme.palette.mode === 'dark';

  const getUserInitial = (): string => {
    if (!user?.name) return '?';
    return user.name.trim().charAt(0).toUpperCase();
  };

  const headerBackground = isDark
    ? theme.palette.background.default
    : `linear-gradient(135deg, ${ColorsTheme.background} 0%, #f5f6fb 40%, #fdf9f5 100%)`;

  const logoBackground = isDark
    ? theme.palette.primary.main
    : `radial-gradient(circle at 30% 0, #fff3, transparent 60%), ${ColorsTheme.orange}`;

  const tabsBackground = isDark ? theme.palette.grey[900] : ColorsTheme.gray;
  const activeTabBg = isDark ? theme.palette.background.paper : '#ffffff';
  const tabsBorderColor = tabsBackground;
  return (
    <Box
      sx={{
        borderBottom: `1px solid ${theme.palette.divider}`,
        px: [2, 4],
        pt: [2, 3],
        pb: 3,
        background: headerBackground,
      }}
    >
      <Stack direction="row" alignItems="center" justifyContent="space-between" gap={2}>
        <Stack direction="row" alignItems="center" gap={2}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 24,
              background: logoBackground,
              boxShadow: '0 6px 16px rgba(0,0,0,0.15)',
            }}
          >
            🔥
          </Box>
          <Box textAlign="left">
            <Typography variant="h5" fontWeight="bold">
              StreakUp
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {t('common:header.tagline', 'Build habits, stay motivated, achieve together')}
            </Typography>
          </Box>
        </Stack>

        <Stack direction="row" alignItems="center" gap={2}>
          <Button
            variant="contained"
            sx={{
              borderRadius: 1,
              px: 3,
              py: 1,
              textTransform: 'none',
              backgroundColor: theme.palette.primary.main,
              '&:hover': { backgroundColor: theme.palette.primary.dark },
            }}
            startIcon={<AddIcon />}
            onClick={() => {
              onChangeSection('home');
              onOpenNewHabit();
            }}
          >
            {t('common:header.newHabit', 'New Habit')}
          </Button>

          <IconButton
            onClick={onOpenProfile}
            aria-label="profile"
            sx={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              background: isDark
                ? theme.palette.secondary.main
                : `linear-gradient(135deg, ${ColorsTheme.blue}, ${ColorsTheme.purple})`,
              color: theme.palette.getContrastText(theme.palette.secondary.main),
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
              '&:hover': { boxShadow: '0 6px 16px rgba(0,0,0,0.25)' },
            }}
          >
            <Typography variant="subtitle2" fontWeight="bold">
              {getUserInitial()}
            </Typography>
          </IconButton>
        </Stack>
      </Stack>

      {/* Tabs row */}
      <Box
        mt={4}
        sx={{
          borderRadius: 2,
          backgroundColor: tabsBackground,
          display: 'grid',
          gridTemplateColumns: `repeat(${headerTabs.length}, 1fr)`,
          overflow: 'hidden',
          border: `5px solid ${tabsBorderColor}`,
          maxWidth: 1200,
          mx: 'auto',
        }}
      >
        {headerTabs.map(tab => {
          const isActive = activeSection === tab.id;
          const label = getTabLabel(tab.id, t);

          return (
            <Box
              key={tab.id}
              onClick={() => onChangeSection(tab.id)}
              sx={{
                cursor: 'pointer',
                py: 1.25,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                bgcolor: isActive ? activeTabBg : 'transparent',
                boxShadow: isActive ? '0 8px 20px rgba(0,0,0,0.08)' : 'none',
                color: isActive ? 'text.primary' : 'text.secondary',
                fontWeight: isActive ? 600 : 400,
                fontSize: '1rem',
                transition: 'all 0.2s ease',
              }}
            >
              {label}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};
