import { Box, Typography, useTheme } from '@mui/material';
import { ReactNode } from 'react';

export interface AnnouncementBannerProps {
  icon?: ReactNode;
  text: ReactNode;
  backgroundColor?: string;
  borderColor?: string;
  iconBackgroundColor?: string;
}

export const AnnouncementBanner: React.FC<AnnouncementBannerProps> = ({
  icon,
  text,
  backgroundColor = '#FFF9E6',
  borderColor = undefined,
  iconBackgroundColor = '#FFE9B8',
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const bg = isDark ? theme.palette.background.paper : backgroundColor;
  const border = isDark ? theme.palette.primary.main : borderColor;
  const iconBg = isDark ? theme.palette.primary.main : iconBackgroundColor;
  const textColor = isDark ? 'text.primary' : 'text.primary';

  return (
    <Box
      sx={{
        borderRadius: 1,
        px: 3,
        py: 1.5,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        background: bg,
        border: `1px solid ${border}`,
        boxShadow: '0 4px 12px rgba(0,0,0,0.04)',
      }}
    >
      {icon && (
        <Box
          sx={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: iconBg,
            fontSize: 18,
          }}
        >
          {icon}
        </Box>
      )}
      <Typography variant="body2" color={textColor}>
        {text}
      </Typography>
    </Box>
  );
};
