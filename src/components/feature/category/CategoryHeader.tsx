import React from 'react';
import { Box } from 'lucide-react';

import { TitleCard } from '@/components/ui';
import { CategoryHeaderPropsType } from '@/types';

export const CategoryHeader = ({ actions }: CategoryHeaderPropsType) => {
  return <TitleCard icon={Box} title="Categories" actions={actions} />;
};

export default CategoryHeader;
