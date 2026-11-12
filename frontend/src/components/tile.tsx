import type { LucideIcon } from 'lucide-react';

import { colors } from '@/constants';
import { cn } from '@/utils/cn';

export interface TileProps {
  icon: LucideIcon;
  color: keyof typeof colors;
}

export const Tile = (props: TileProps) => {
  const { color, icon: Icon } = props;

  return (
    <div
      className={cn(
        'flex items-center justify-center size-10 rounded-md',
        colors[color as keyof typeof colors].container
      )}
    >
      <Icon
        className={cn('size-5', colors[color as keyof typeof colors].icon)}
      />
    </div>
  );
};
