'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';

import AddNewCategoryModal from './AddNewCategoryModal';
import { CategoryBody } from './CategoryBody';
import { TitleCardActionType } from '@/types/commonTypes/TitleCardActionType';
import CategoryHeader from './CategoryHeader';
import { useLazyGetCategoryQuery } from '@/store/services/category';
import UpdateCategoryModal from './UpdateCategoryModal';
import DeleteCategoryModal from './DeleteCategoryModal';

export const CategoryContent = () => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setViewIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [categoryDeleteId, setCategoryDeleteId] = useState<number | string>('');
  const [categoryEditId, setCategoryEditId] = useState<number | string>('');

  const [
    getCategoryById,
    {
      isLoading: isGetCategoryLoading,
      isError: isGetCategoryError,
      isSuccess: isGetCategorySuccess,
      error: getCategoryError,
      data: getCategoryData,
    },
  ] = useLazyGetCategoryQuery();

  const toggleCreateCategoryModal = (open: boolean) => {
    setIsCreateModalOpen(open);
  };

  const headerActions: TitleCardActionType[] = [
    {
      label: 'Add Category',
      icon: Plus,
      variant: 'default' as const,
      onClick: () => {
        setIsCreateModalOpen(true);
      },
    },
  ];

  const onViewOpenHandler = (data: any) => {
    setViewIsModalOpen(true);
    getCategoryById(data?.category_unique_id);
  };

  const onViewCloseHandler = () => {
    setViewIsModalOpen(false);
  };

  const onEditOpenHandler = (data: any) => {
    setIsEditModalOpen(true);
    getCategoryById(data?.category_unique_id);
    setCategoryEditId(data?.category_unique_id);
  };

  const onEditCloseHandler = () => {
    setIsEditModalOpen(false);
    setCategoryEditId('');
  };

  const onDeleteOpenHandler = (data: any) => {
    setCategoryDeleteId(data?.category_unique_id);
    setIsDeleteModalOpen(true);
  };

  const onDeleteCloseHandler = () => {
    setCategoryDeleteId('');
    setIsDeleteModalOpen(false);
  };

  return (
    <div className="px-4">
      <CategoryHeader actions={headerActions} />
      <CategoryBody
        onViewOpenHandler={onViewOpenHandler}
        onViewCloseHandler={onViewCloseHandler}
        onEditOpenHandler={onEditOpenHandler}
        onDeleteOpenHandler={onDeleteOpenHandler}
        isViewModalOpen={isViewModalOpen}
        isGetCategoryLoading={isGetCategoryLoading}
        isGetCategoryError={isGetCategoryError}
        isGetCategorySuccess={isGetCategorySuccess}
        getCategoryData={getCategoryData?.data}
      />
      <AddNewCategoryModal
        isModalOpen={isCreateModalOpen}
        toggleCreateCategoryModal={toggleCreateCategoryModal}
      />
      <UpdateCategoryModal
        isEditModalOpen={isEditModalOpen}
        isGetCategoryLoading={isGetCategoryLoading}
        isGetCategoryError={isGetCategoryError}
        isGetCategorySuccess={isGetCategorySuccess}
        getCategoryData={getCategoryData?.data}
        categoryEditId={categoryEditId}
        onEditCloseHandler={onEditCloseHandler}
      />
      <DeleteCategoryModal
        isDeleteModalOpen={isDeleteModalOpen}
        categoryDeleteId={categoryDeleteId}
        onDeleteCloseHandler={onDeleteCloseHandler}
      />
    </div>
  );
};
