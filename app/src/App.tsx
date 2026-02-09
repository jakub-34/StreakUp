import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { AppRouter } from './AppRouter';
import { StorageProvider } from './context/storage';
import { AuthProvider } from './context/auth';
import { ColorsTheme, ColorsThemeDark } from './constants/colors';
import { createI18next } from './utils/i18n';
import { ThemeModeProvider, useThemeMode } from './context/theme/ThemeModeContext';

createI18next();

const emotionCache = createCache({
  key: 'streakup',
  nonce: document.querySelector<HTMLScriptElement>('script[nonce]')?.nonce,
});

const queryClient = new QueryClient();

export const basename = import.meta.env.VITE_BASENAME;

const createAppTheme = (mode: 'light' | 'dark') => {
  const paletteSource = mode === 'light' ? ColorsTheme : ColorsThemeDark;
  return createTheme({
    palette: {
      mode,
      primary: {
        main: paletteSource.blue,
      },
      secondary: {
        main: paletteSource.purple,
      },
      background: {
        default: paletteSource.background,
      },
      text: {
        primary: mode === 'light' ? paletteSource.black : paletteSource.white,
      },
    },
    shape: {
      borderRadius: 16,
    },
  });
};

const AppInner = () => {
  const { mode } = useThemeMode();
  const theme = createAppTheme(mode);
  return (
    <CacheProvider value={emotionCache}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <StorageProvider>
            <AuthProvider>
              <AppRouter />
            </AuthProvider>
          </StorageProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </CacheProvider>
  );
};

export const App = () => (
  <ThemeModeProvider>
    <AppInner />
  </ThemeModeProvider>
);
