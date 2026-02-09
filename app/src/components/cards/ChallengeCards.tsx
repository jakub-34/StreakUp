import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Collapse,
  Table,
  TableBody,
  TableRow,
  TableCell,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import { useState } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { Challenge } from '../../context/challenge/types';
import { HabitResponse } from '../../context/habit/types';

interface ChallengeCardsProps {
  challenges: Challenge[];
  habits?: HabitResponse[];
  onJoinChallenge?: (challengeId: number) => void;
  onLeaveChallenge?: (challengeId: number) => void;
}

export const ChallengeCards = ({
  challenges,
  habits = [],
  onJoinChallenge,
  onLeaveChallenge,
}: ChallengeCardsProps) => {
  const [expandedChallenges, setExpandedChallenges] = useState<Record<number, boolean>>({});
  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    action: 'join' | 'leave' | null;
    challengeId: number | null;
    challengeName: string;
  }>({
    open: false,
    action: null,
    challengeId: null,
    challengeName: '',
  });

  const toggleChallenge = (challengeId: number) => {
    setExpandedChallenges(prev => ({
      ...prev,
      [challengeId]: !prev[challengeId],
    }));
  };

  const handleOpenConfirm = (
    action: 'join' | 'leave',
    challengeId: number,
    challengeName: string
  ) => {
    setConfirmDialog({ open: true, action, challengeId, challengeName });
  };

  const handleCloseConfirm = () => {
    setConfirmDialog({ open: false, action: null, challengeId: null, challengeName: '' });
  };

  const handleConfirm = () => {
    if (confirmDialog.challengeId !== null) {
      if (confirmDialog.action === 'join') {
        onJoinChallenge?.(confirmDialog.challengeId);
      } else if (confirmDialog.action === 'leave') {
        onLeaveChallenge?.(confirmDialog.challengeId);
      }
    }
    handleCloseConfirm();
  };

  const getHabitById = (habitId: number) => {
    return habits.find(h => h.habitId === habitId);
  };

  const getRankBadge = (index: number) => {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return `${index + 1}.`;
  };

  return (
    <Box display="flex" flexDirection="column" gap={2}>
      {challenges.map(challenge => (
        <Card key={challenge.challengeId} sx={{ borderRadius: 2 }}>
          <CardContent>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Box flex={1}>
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  {challenge.name}
                </Typography>
                {getHabitById(challenge.habitId) && (
                  <Box display="flex" alignItems="center" gap={0.5} mb={1}>
                    <Typography variant="body2" color="text.secondary">
                      {getHabitById(challenge.habitId)!.emoji}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" fontStyle="italic">
                      {getHabitById(challenge.habitId)!.name}
                    </Typography>
                  </Box>
                )}
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {challenge.description}
                </Typography>
                <Typography variant="body2" color="text.primary" sx={{ mt: 1 }}>
                  👥 {challenge.participantCount} participants
                </Typography>
              </Box>
              <Box display="flex" gap={1}>
                {challenge.isJoined && (
                  <>
                    <Button
                      variant="outlined"
                      onClick={() => toggleChallenge(challenge.challengeId)}
                      startIcon={
                        expandedChallenges[challenge.challengeId] ? (
                          <ExpandLessIcon />
                        ) : (
                          <ExpandMoreIcon />
                        )
                      }
                      sx={{ textTransform: 'none', whiteSpace: 'nowrap' }}
                    >
                      View more
                    </Button>
                    <Button
                      variant="contained"
                      color="error"
                      onClick={() =>
                        handleOpenConfirm('leave', challenge.challengeId, challenge.name)
                      }
                      sx={{ textTransform: 'none', whiteSpace: 'nowrap' }}
                    >
                      Leave
                    </Button>
                  </>
                )}
                {!challenge.isJoined && challenge.isPublic && (
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => handleOpenConfirm('join', challenge.challengeId, challenge.name)}
                    sx={{ textTransform: 'none', whiteSpace: 'nowrap' }}
                  >
                    Join
                  </Button>
                )}
              </Box>
            </Box>

            <Collapse in={expandedChallenges[challenge.challengeId]}>
              <Box mt={3}>
                <Table>
                  <TableBody>
                    {challenge.participants.map((participant, index) => (
                      <TableRow key={participant.userId}>
                        <TableCell width="60px">
                          <Typography variant="body1" fontSize="1.2rem">
                            {getRankBadge(index)}
                          </Typography>
                        </TableCell>
                        <TableCell>{participant.name}</TableCell>
                        <TableCell align="right">
                          <Typography variant="body2" color="text.secondary">
                            Completions: {participant.completions ?? 0}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Box>
            </Collapse>
          </CardContent>
        </Card>
      ))}

      <Dialog open={confirmDialog.open} onClose={handleCloseConfirm} maxWidth="xs" fullWidth>
        <DialogTitle>
          {confirmDialog.action === 'join' ? 'Join Challenge' : 'Leave Challenge'}
        </DialogTitle>
        <DialogContent>
          <Typography>
            {confirmDialog.action === 'join'
              ? `Are you sure you want to join "${confirmDialog.challengeName}"?`
              : `Are you sure you want to leave "${confirmDialog.challengeName}"?`}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseConfirm} sx={{ textTransform: 'none' }}>
            Cancel
          </Button>
          <Button
            onClick={handleConfirm}
            variant="contained"
            color={confirmDialog.action === 'leave' ? 'error' : 'primary'}
            sx={{ textTransform: 'none' }}
          >
            {confirmDialog.action === 'join' ? 'Join' : 'Leave'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ChallengeCards;
