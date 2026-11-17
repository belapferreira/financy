import { DotIcon } from 'lucide-react';

import { icons } from '@/constants';

export const getCategoryIcon = (icon: string) => {
  const iconFormatted = icon.replace(/_/g, '-');

  return icons.find(i => i.slug === iconFormatted)?.icon || DotIcon;
};
