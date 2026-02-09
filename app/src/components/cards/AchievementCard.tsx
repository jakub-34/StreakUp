import React, { ReactElement } from 'react';

import { Card, Box, Typography, Avatar } from '@mui/material';

import { alpha } from '@mui/material/styles';

import StarBorderRoundedIcon from '@mui/icons-material/StarBorderRounded';

interface AchievementCardProps {
  title?: string;
  description?: string;
  status?: 'Unlocked!' | 'Locked';
  icon?: ReactElement;
  color?: string;
}

const AchievementCard = ({
  title = 'First Steps',
  description = 'Create your first habit',
  status = 'Unlocked!',
  icon = <StarBorderRoundedIcon />,
  color = '#3b82f6',
}: AchievementCardProps) => {
  const isLocked = status === 'Locked';
  const opacity = isLocked ? 0.5 : 1;
  const borderOpacity = isLocked ? 0.1 : 0.2;
  const shadowOpacity = isLocked ? 0.05 : 0.1;
  const topBgOpacity = isLocked ? 0.04 : 0.08;
  const avatarBgOpacity = isLocked ? 0.08 : 0.15;
  const badgeOpacity = isLocked ? 0.6 : 1;

  return (
    <Card
      elevation={0}
      sx={{
        width: 320,
        borderRadius: 2,
        border: `2px solid ${alpha(color, borderOpacity)}`,
        boxShadow: `0 4px 20px ${alpha(color, shadowOpacity)}`,
        overflow: 'hidden',
        position: 'relative',
        bgcolor: 'background.paper',
        opacity,
        filter: isLocked ? 'grayscale(0.3)' : 'none',
        transition: 'all 0.3s ease',
      }}
    >
      {/* --- Top Colored Section --- */}

      <Box
        sx={{
          bgcolor: alpha(color, topBgOpacity),
          p: 3,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          height: 80,
        }}
      >
        {/* Icon Container (Circle) */}

        <Avatar
          sx={{
            bgcolor: alpha(color, avatarBgOpacity),
            color: 'text.primary',
            width: 48,
            height: 48,
            opacity: isLocked ? 0.7 : 1,
          }}
        >
          {React.cloneElement(icon as ReactElement<{ sx?: object }>, { sx: { fontSize: 28 } })}
        </Avatar>

        {/* Status Badge (Pill) */}

        <Box
          sx={{
            bgcolor: alpha(color, badgeOpacity),
            color: '#fff',
            borderRadius: '20px',
            px: 2,
            py: 0.5,
            fontWeight: 600,
            fontSize: '0.85rem',
            boxShadow: isLocked
              ? `0 2px 8px ${alpha(color, 0.2)}`
              : `0 2px 8px ${alpha(color, 0.4)}`,
          }}
        >
          {status}
        </Box>
      </Box>

      {/* --- Bottom White Section --- */}

      <Box sx={{ p: 3, pt: 2, bgcolor: 'background.paper' }}>
        <Typography
          variant="h6"
          component="div"
          sx={{
            fontWeight: 600,
            mb: 0.5,
            opacity: isLocked ? 0.7 : 1,
          }}
        >
          {title}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            fontSize: '0.95rem',
            opacity: isLocked ? 0.6 : 1,
          }}
        >
          {description}
        </Typography>
      </Box>
    </Card>
  );
};

export default AchievementCard;
