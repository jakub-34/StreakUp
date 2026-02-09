import { Box, Button, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { AnnouncementBanner } from '../components/common/AnnouncementBanner';
import { FilterBar } from '../components/filters/FilterBar';
import { useState, useEffect, useRef } from 'react';
import AddIcon from '@mui/icons-material/Add';
import { HabitResponse } from '../context/habit/types';
import { ChallengeCards } from '../components/cards/ChallengeCards';
import { Challenge } from '../context/challenge/types';
import { JoinChallengeModal } from '../components/modal/JoinChallengeModal';

export type ChallengesFilterMode = 'joined' | 'public';

interface ChallengesPageProps {
  onChangeSection?: (section: string) => void;
  onOpenNewChallenge?: () => void;
  onOpenJoinChallenge?: () => void;
  onChallengeCreated?: () => void;
  habits?: HabitResponse[];
  challenges: Challenge[];
  onJoinChallenge: (challengeId: number) => void;
  onLeaveChallenge: (challengeId: number) => void;
  onJoinChallengeByLink?: (link: string) => Promise<void>;
}

const ChallengesPage = ({
  onOpenNewChallenge,
  onOpenJoinChallenge,
  onChallengeCreated,
  habits = [],
  challenges,
  onJoinChallenge,
  onLeaveChallenge,
  onJoinChallengeByLink,
}: ChallengesPageProps) => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [filterDone, setFilterDone] = useState<ChallengesFilterMode>('joined');
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const prevChallengesCountRef = useRef(challenges.length);

  // Switch to 'joined' tab when a new challenge is created
  useEffect(() => {
    if (challenges.length > prevChallengesCountRef.current) {
      setFilterDone('joined');
      setSearch('');
      onChallengeCreated?.();
    }
    prevChallengesCountRef.current = challenges.length;
  }, [challenges.length, onChallengeCreated]);

  const theme = useTheme();
  const challengeModes = [
    { value: 'joined', label: t('filter:challenge.mode.joined', 'Joined') },
    { value: 'public', label: t('filter:challenge.mode.public', 'Public') },
  ] as const;

  const filteredChallenges = challenges.filter(challenge => {
    // Filter by search text
    const matchesSearch =
      search === '' ||
      challenge.name.toLowerCase().includes(search.toLowerCase()) ||
      challenge.description.toLowerCase().includes(search.toLowerCase());

    // Filter by mode
    const matchesMode =
      filterDone === 'joined'
        ? challenge.isJoined === true
        : challenge.isPublic === true && challenge.isJoined !== true;

    return matchesSearch && matchesMode;
  });

  return (
    <Box margin={1}>
      <Box marginY={2}>
        <AnnouncementBanner
          icon={'🏆'}
          text={t('page:challenges.announcementBanner.text')}
          backgroundColor="#d1f0ffff"
          iconBackgroundColor="#a2e0ffff"
        />
      </Box>

      <Box display="flex" alignItems="center" gap={2}>
        <Box flex={1}>
          <FilterBar<ChallengesFilterMode>
            value={{ search, mode: filterDone }}
            onChange={next => {
              setSearch(next.search);
              setFilterDone(next.mode);
            }}
            searchLabel={t('filter:challenge.search.label', 'Search challenges')}
            searchPlaceholder={t('filter:challenge.search.placeholder', 'Type challenge name...')}
            modes={challengeModes}
          />
        </Box>

        <Button
          variant="outlined"
          sx={{
            borderRadius: 1,
            px: 3,
            py: 1,
            textTransform: 'none',
            whiteSpace: 'nowrap',
            mt: '-24px',
          }}
          onClick={() => {
            setIsJoinModalOpen(true);
            onOpenJoinChallenge?.();
          }}
        >
          {t('common:joinChallengeButton.label', 'Join Challenge')}
        </Button>

        <Button
          variant="contained"
          sx={{
            borderRadius: 1,
            px: 3,
            py: 1,
            textTransform: 'none',
            backgroundColor: theme.palette.secondary.main,
            '&:hover': { backgroundColor: theme.palette.secondary.dark },
            whiteSpace: 'nowrap',
            mt: '-24px',
          }}
          startIcon={<AddIcon />}
          onClick={() => {
            onOpenNewChallenge?.();
          }}
          disabled={habits.length === 0}
        >
          {t('common:newChallengeButton.label', 'New Challenge')}
        </Button>
      </Box>

      <Box marginTop={3}>
        <ChallengeCards
          challenges={filteredChallenges}
          habits={habits}
          onJoinChallenge={onJoinChallenge}
          onLeaveChallenge={onLeaveChallenge}
        />
      </Box>

      <JoinChallengeModal
        open={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
        onJoin={async link => {
          try {
            await onJoinChallengeByLink?.(link);
            setIsJoinModalOpen(false);
          } catch (error) {
            setIsJoinModalOpen(false);
          }
        }}
      />
    </Box>
  );
};

export default ChallengesPage;
