import { Box, Typography, useTheme } from '@mui/material';

export const Footer: React.FC = () => {
  const theme = useTheme();
  return (
    <Box
      component="footer"
      sx={{
        borderTop: `1px solid ${theme.palette.divider}`,
        px: [2, 4],
        py: 2.5,
        mt: 4,
        bgcolor: theme.palette.background.default,
      }}
    >
      <Box
        sx={{
          maxWidth: '1200px',
          mx: 'auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          fontSize: 12,
          color: 'text.secondary',
        }}
      >
        <Typography variant="caption" sx={{ fontSize: 11 }}>
          &copy; PV252 - 2025 StreakUp
        </Typography>
        <Typography variant="caption" sx={{ fontSize: 11 }}>
          Build habits, stay motivated, achieve together
        </Typography>
      </Box>
    </Box>
  );
};
