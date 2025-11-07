import { Box } from 'lucide-react';
import { TitleCard } from '@/components/ui';
import { CategoryHeaderPropsType } from '@/types';

const SubCategoryHeader = ({ actions }: CategoryHeaderPropsType) => {
  return <TitleCard icon={Box} title="Sub Categories" actions={actions} />;
};

export default SubCategoryHeader;
