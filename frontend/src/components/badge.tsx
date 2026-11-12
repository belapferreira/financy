import { cn } from 'cn';

import { colors } from '@/constants';

export interface BadgeProps {
  title: string;
  color: keyof typeof colors;
}

export const Badge = (props: BadgeProps) => {
  const { title, color } = props;

  return (
    <span
      className={cn(
        'rounded-full px-3 py-1 text-sm text-medium',
        colors[color as keyof typeof colors].container,
        colors[color as keyof typeof colors].text
      )}
    >
      {title}
    </span>
  );
};
