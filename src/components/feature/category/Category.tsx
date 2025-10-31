'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';

import AddNewCategory from './AddNewCategory';
import { CategoryBody } from './CategoryBody';
import { TitleCardActionType } from '@/types/common/TitleCardActionType';
import CategoryHeader from './CategoryHeader';
import { useGetCategoriesQuery } from '@/store/services/category';

export const CategoryContent = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const data = useGetCategoriesQuery();

  console.log('🚀 ~ CategoryContent ~ data:', data);

  const headerActions: TitleCardActionType[] = [
    {
      label: 'Add Category',
      icon: Plus,
      variant: 'default' as const,
      onClick: () => {
        setIsModalOpen(true);
      },
    },
  ];

  return (
    <div className="px-4">
      <CategoryHeader actions={headerActions} />
      <CategoryBody />
      {isModalOpen && <AddNewCategory isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen} />}
    </div>
  );
};
