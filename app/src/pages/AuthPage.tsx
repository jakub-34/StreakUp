import { useState } from 'react';
import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Paper,
  Tabs,
  Tab,
  Alert,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/auth';

type AuthMode = 'signin' | 'signup';

export const AuthPage = () => {
  const { t } = useTranslation();
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleModeChange = (_event: React.SyntheticEvent, newMode: AuthMode) => {
    setMode(newMode);
    setError(null);
    setEmail('');
    setPassword('');
    setName('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      let result;
      if (mode === 'signin') {
        result = await signIn({ email, password });
      } else {
        if (!name.trim()) {
          setError(t('auth:nameRequired', 'Name is required'));
          setLoading(false);
          return;
        }
        result = await signUp({ email, password, name: name.trim() });
      }

      if (!result.success) {
        setError(result.error || t('auth:error', 'An error occurred'));
      }
    } catch (err) {
      setError(t('auth:error', 'An error occurred'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ display: 'flex', alignItems: 'center', minHeight: '100vh' }}>
      <Paper
        elevation={3}
        sx={{
          width: '100%',
          p: 4,
          borderRadius: 2,
        }}
      >
        <Typography variant="h4" component="h1" gutterBottom align="center" fontWeight={600}>
          {t('auth:title', 'StreakUp')}
        </Typography>
        <Typography variant="body2" color="text.secondary" align="center" mb={3}>
          {t('auth:subtitle', 'Build habits, stay motivated, achieve together')}
        </Typography>

        <Tabs value={mode} onChange={handleModeChange} centered sx={{ mb: 3 }}>
          <Tab
            label={t('auth:signIn', 'Sign In')}
            value="signin"
            sx={{ textTransform: 'none', fontSize: 16 }}
          />
          <Tab
            label={t('auth:signUp', 'Sign Up')}
            value="signup"
            sx={{ textTransform: 'none', fontSize: 16 }}
          />
        </Tabs>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <TextField
              fullWidth
              label={t('auth:name', 'Name')}
              value={name}
              onChange={e => setName(e.target.value)}
              margin="normal"
              required
              autoComplete="name"
              disabled={loading}
            />
          )}

          <TextField
            fullWidth
            label={t('auth:email', 'Email')}
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            margin="normal"
            required
            autoComplete="email"
            disabled={loading}
          />

          <TextField
            fullWidth
            label={t('auth:password', 'Password')}
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            margin="normal"
            required
            autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
            disabled={loading}
          />

          {mode === 'signin' && (
            <Box sx={{ mt: 2, mb: 2 }}>
              <Typography variant="caption" color="text.secondary">
                {t('auth:mockAccounts', 'Mock accounts:')}
              </Typography>
              <Typography variant="caption" component="div" color="text.secondary" sx={{ mt: 0.5 }}>
                {t('auth:mockAccount1', 'user1@example.com / password123')}
              </Typography>
            </Box>
          )}

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2, py: 1.5, textTransform: 'none', fontSize: 16 }}
            disabled={loading || !email || !password || (mode === 'signup' && !name.trim())}
          >
            {loading
              ? t('auth:loading', 'Loading...')
              : mode === 'signin'
                ? t('auth:signIn', 'Sign In')
                : t('auth:signUp', 'Sign Up')}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};
