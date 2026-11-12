import { Route, Routes } from 'react-router-dom';

import { CategoriesPage } from './pages/categories';
import { DashboardPage } from './pages/dashboard';
import { LoginPage } from './pages/login';
import { ProfilePage } from './pages/profile';
import { RegisterPage } from './pages/register';
import { TransactionsPage } from './pages/transactions';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/transactions" element={<TransactionsPage />} />
      <Route path="/categories" element={<CategoriesPage />} />

      <Route path="/profile" element={<ProfilePage />} />
    </Routes>
  );
};
