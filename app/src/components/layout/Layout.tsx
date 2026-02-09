import { Suspense, useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import { useTranslation } from 'react-i18next';

import { Footer } from './Footer';
import { Header, SectionId } from './Header';
import { HEADER_FOOTER_HEIGHT } from '../../constants/dimensions';
import HabitPage from '../../pages/HabitPage';
import ChallengesPage from '../../pages/ChallengesPage';
import AchievementsPage from '../../pages/AchievementsPage';
import { ProfileModal } from '../modal/ProfileModal';
import HabitModal from '../modal/HabitModal';
import { ChallengeModal } from '../modal/NewChallengeModal';
import { AchievementUnlockModal } from '../modal/AchievementUnlockModal';
import { useAddHabitMutation, useHabits } from '../../context/habit/hooks';
import { useToast } from '../common/AppToastProvider';
import { mockAchievements } from '../../context/achievement/mocks';
import { useAchievements } from '../../context/achievement/hooks';
import { useChallenges } from '../../context/challenge/hooks';

export const Layout: React.FC = () => {
  const layoutHeight = `calc(100vh - ${HEADER_FOOTER_HEIGHT})`;

  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { showToast } = useToast();
  const { habits, setHabits } = useHabits();
  const { challenges, createChallenge, joinChallenge, leaveChallenge, joinChallengeByLink } =
    useChallenges();
  const addHabitMutation = useAddHabitMutation({
    onSuccess: newHabit => {
      setHabits(prev => [...prev, newHabit]);
      showToast({
        message: t('toast:habit.create.success', {
          defaultValue: 'Habit "{{name}}" created',
          name: newHabit.name,
        }),
        variant: 'success',
      });
    },
    onError: () => {
      showToast({
        message: t('toast:habit.create.error', 'Failed to create habit'),
        variant: 'error',
      });
    },
  });

  const [section, setSection] = useState<SectionId>('home');
  const [profileOpen, setProfileOpen] = useState(false);
  const [isChallengeModalOpen, setIsChallengeModalOpen] = useState(false);

  const { newlyUnlocked } = useAchievements(mockAchievements);
  const [showUnlockModal, setShowUnlockModal] = useState(false);
  const [unlockedAchievement, setUnlockedAchievement] = useState<typeof newlyUnlocked>(null);

  useEffect(() => {
    if (newlyUnlocked) {
      setUnlockedAchievement(newlyUnlocked);
      setShowUnlockModal(true);
    }
  }, [newlyUnlocked]);

  const handleCloseUnlockModal = () => {
    setShowUnlockModal(false);
    setTimeout(() => {
      setUnlockedAchievement(null);
    }, 300);
  };

  const handleJoinChallengeByLink = async (challengeLink: string) => {
    try {
      const { newHabit } = joinChallengeByLink(challengeLink);
      setHabits(prev => [...prev, newHabit]);

      showToast({
        message: t('toast:challenge.join.success', {
          defaultValue: 'Successfully joined the challenge!',
        }),
        variant: 'success',
      });
    } catch (error) {
      showToast({
        message: t('toast:challenge.join.invalidLink', {
          defaultValue: 'Invalid challenge link. Please check the link and try again.',
        }),
        variant: 'error',
      });
      throw error;
    }
  };

  const renderContent = () => {
    switch (section) {
      case 'home':
        return <HabitPage habits={habits} setHabits={setHabits} />;
      case 'challenges':
        return (
          <ChallengesPage
            habits={habits}
            challenges={challenges}
            onOpenNewChallenge={() => setIsChallengeModalOpen(true)}
            onJoinChallenge={joinChallenge}
            onLeaveChallenge={leaveChallenge}
            onJoinChallengeByLink={handleJoinChallengeByLink}
          />
        );
      case 'achievements':
        return <AchievementsPage />;
      default:
        return <HabitPage habits={habits} setHabits={setHabits} />;
    }
  };

  return (
    <>
      <Header
        activeSection={section}
        onChangeSection={setSection}
        onOpenProfile={() => setProfileOpen(true)}
        onOpenNewHabit={() => setIsModalOpen(true)}
      />

      <Box
        component="main"
        minHeight={layoutHeight}
        sx={{ flexGrow: 1, maxWidth: '1200px', margin: 'auto' }}
      >
        <Suspense fallback={'<SpinnerLoader />'}>{renderContent()}</Suspense>
      </Box>

      <Footer />
      <HabitModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={request => addHabitMutation.mutate({ request })}
      />
      <ChallengeModal
        open={isChallengeModalOpen}
        onClose={() => setIsChallengeModalOpen(false)}
        onSuccess={challenge => {
          createChallenge(challenge);
          showToast({
            message: t('toast:challenge.create.success', {
              defaultValue: 'Challenge "{{name}}" created',
              name: challenge.name,
            }),
            variant: 'success',
          });
        }}
        habits={habits}
      />
      <ProfileModal open={profileOpen} onClose={() => setProfileOpen(false)} />
      <AchievementUnlockModal
        open={showUnlockModal}
        onClose={handleCloseUnlockModal}
        achievement={unlockedAchievement}
      />
    </>
  );
};
