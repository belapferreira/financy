import { cn } from 'cn';
import { Link, useLocation } from 'react-router-dom';

import financyLogo from '@/assets/financy-horizontal-logo.svg';

import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

export const Header = () => {
  const location = useLocation();

  const isDashboardPage = location.pathname === '/dashboard';
  const isTransactionsPage = location.pathname === '/transactions';
  const isCategoriesPage = location.pathname === '/categories';

  return (
    <header className="flex items-center py-4 bg-white border-b px-5">
      <div className="flex items-center justify-between w-full max-w-7xl mx-auto">
        <Link to="/dashboard">
          <img src={financyLogo} alt="Financy" width={100} height={24} />
        </Link>

        <nav>
          <ul className="flex items-center gap-5 text-sm text-muted-foreground">
            <li>
              <Link
                to="/dashboard"
                className={cn(
                  !isDashboardPage && 'hover:text-secondary-foreground',
                  isDashboardPage && 'font-semibold text-brand-base'
                )}
              >
                Dashboard
              </Link>
            </li>

            <li>
              <Link
                to="/transactions"
                className={cn(
                  !isTransactionsPage && 'hover:text-secondary-foreground',
                  isTransactionsPage && 'font-semibold text-brand-base'
                )}
              >
                Transações
              </Link>
            </li>

            <li>
              <Link
                to="/categories"
                className={cn(
                  !isCategoriesPage && 'hover:text-secondary-foreground',
                  isCategoriesPage && 'font-semibold text-brand-base'
                )}
              >
                Categorias
              </Link>
            </li>
          </ul>
        </nav>

        <Link to="/profile" className="flex items-center gap-2">
          <Avatar size="lg">
            <AvatarImage src="https://github.com/belapferreira.png" />
            <AvatarFallback>BF</AvatarFallback>
          </Avatar>
        </Link>
      </div>
    </header>
  );
};
