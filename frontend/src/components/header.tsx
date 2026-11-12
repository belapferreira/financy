import financyLogo from '@/assets/financy-horizontal-logo.svg';

import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

export const Header = () => {
  return (
    <header className="flex items-center py-4 bg-white border-b px-5">
      <div className="flex items-center justify-between w-full max-w-7xl mx-auto">
        <img src={financyLogo} alt="Financy" width={100} height={24} />

        <Avatar>
          <AvatarImage src="https://github.com/belapferreira.png" />
          <AvatarFallback>BF</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
};
