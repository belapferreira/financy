import type { ReactNode } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import { CategoriesPage } from './pages/categories';
import { DashboardPage } from './pages/dashboard';
import { LoginPage } from './pages/login';
import { ProfilePage } from './pages/profile';
import { RegisterPage } from './pages/register';
import { TransactionsPage } from './pages/transactions';
import { useAuthStore } from './stores/auth';

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated } = useAuthStore(state => state);

  if (isAuthenticated) {
    return <>{children}</>;
  }

  return <Navigate to="/login" replace />;
};

const PublicRoute = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated } = useAuthStore(state => state);

  if (!isAuthenticated) {
    return <>{children}</>;
  }

  return <Navigate to="/" replace />;
};

export const AppRoutes = () => {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicRoute>
            <RegisterPage />
          </PublicRoute>
        }
      />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/transactions"
        element={
          <ProtectedRoute>
            <TransactionsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/categories"
        element={
          <ProtectedRoute>
            <CategoriesPage />
          </ProtectedRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};
