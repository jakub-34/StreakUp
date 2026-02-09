import { useMemo } from 'react';
import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import AchievementCard from '../components/cards/AchievementCard';
import { mockAchievements } from '../context/achievement/mocks';
import { useAchievements } from '../context/achievement/hooks';
import { AnnouncementBanner } from '../components/common/AnnouncementBanner';

const AchievementsPage = () => {
  const { t } = useTranslation();
  const { achievements } = useAchievements(mockAchievements);

  // Sort achievements: unlocked first, then locked
  const sortedAchievements = useMemo(() => {
    return [...achievements].sort((a, b) => {
      if (a.status === 'Unlocked!' && b.status === 'Locked') {
        return -1;
      }
      if (a.status === 'Locked' && b.status === 'Unlocked!') {
        return 1;
      }
      return 0;
    });
  }, [achievements]);

  return (
    <Box sx={{ width: '100%', px: [2, 3, 4] }} textAlign="center">
      <Box marginY={2}>
        <AnnouncementBanner
          icon={'🏆'}
          text={t(
            'page:achievements.announcementBanner.text',
            'Complete habits and reach milestones to unlock achievements!'
          )}
          backgroundColor="#F3E5F5"
          iconBackgroundColor="#E1BEE7"
        />
      </Box>
      <h1>{t('page:achievements.title')}</h1>
      <p>{t('page:achievements.description')}</p>
      <Box
        sx={{
          mt: 4,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 3,
          justifyContent: 'center',
          width: '100%',
        }}
      >
        {sortedAchievements.map(achievement => (
          <AchievementCard
            key={achievement.id}
            title={achievement.title}
            description={achievement.description}
            status={achievement.status}
            icon={achievement.icon}
            color={achievement.color}
          />
        ))}
      </Box>
    </Box>
  );
};

export default AchievementsPage;
