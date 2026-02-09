import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';

import { Routes } from './constants/routes';
import { Layout } from './components/layout/Layout';
import { AuthPage } from './pages/AuthPage';
import { useAuth } from './context/auth';

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to={Routes.AUTH} replace />;
  }
  return <>{children}</>;
};

const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) {
    return <Navigate to={Routes.HOME} replace />;
  }
  return <>{children}</>;
};

const AuthPageWrapper = () => (
  <PublicRoute>
    <AuthPage />
  </PublicRoute>
);

const LayoutWrapper = () => (
  <ProtectedRoute>
    <Layout />
  </ProtectedRoute>
);

const routes = createBrowserRouter(
  [
    {
      path: Routes.AUTH,
      element: <AuthPageWrapper />,
    },
    {
      path: Routes.HOME,
      element: <LayoutWrapper />,
    },
  ],
  { basename: import.meta.env.VITE_BASENAME }
);

export const AppRouter = () => {
  return <RouterProvider router={routes} />;
};
