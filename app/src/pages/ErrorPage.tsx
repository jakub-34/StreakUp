import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';

const ErrorPage = () => {
  const { t } = useTranslation();
  return (
    <Box justifyContent="center" alignItems="center" padding={[1, 2]} textAlign="center">
      <h1>{t('page:error.title')}</h1>
      <p>{t('page:error.description')}</p>
    </Box>
  );
};

export default ErrorPage;
