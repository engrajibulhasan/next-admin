'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { TitleCardActionType } from '@/types/commonTypes/TitleCardActionType';
import SubCategoryHeader from './SubCategoryHeader';
import SubCategoryBody from './SubCategoryBody';
import { useLazyGetSubCategoryQuery } from '@/store/services/sub-category';
import AddNewSubCategoryModal from './AddNewSubCategoryModal';
import UpdateSubCategoryModal from './UpdateSubCategoryModal';
import DeleteSubCategoryModal from './DeleteSubCategoryModal';

const SubCategoryContent = () => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [subCategoryDeleteId, setSubCategoryDeleteId] = useState<number | string>('');
  const [subCategoryEditId, setSubCategoryEditId] = useState<number | string>('');

  const [
    getSubCategoryById,
    {
      isLoading: isGetSubCategoryLoading,
      isError: isGetSubCategoryError,
      isSuccess: isGetSubCategorySuccess,
      error: getSubCategoryError,
      data: getSubCategoryData,
    },
  ] = useLazyGetSubCategoryQuery();

  const toggleCreateSubCategoryModal = (open: boolean) => {
    setIsCreateModalOpen(open);
  };

  const headerActions: TitleCardActionType[] = [
    {
      label: 'Add Sub Category',
      icon: Plus,
      variant: 'default' as const,
      onClick: () => {
        setIsCreateModalOpen(true);
      },
    },
  ];

  const onViewOpenHandler = (data: any) => {
    setIsViewModalOpen(true);
    getSubCategoryById(data?.sub_category_unique_id);
  };

  const onViewCloseHandler = () => {
    setIsViewModalOpen(false);
  };

  const onEditOpenHandler = (data: any) => {
    setIsEditModalOpen(true);
    getSubCategoryById(data?.sub_category_unique_id);
    setSubCategoryEditId(data?.sub_category_unique_id);
  };

  const onEditCloseHandler = () => {
    setIsEditModalOpen(false);
    setSubCategoryEditId('');
  };

  const onDeleteOpenHandler = (data: any) => {
    setSubCategoryDeleteId(data?.sub_category_unique_id);
    setIsDeleteModalOpen(true);
  };

  const onDeleteCloseHandler = () => {
    setSubCategoryDeleteId('');
    setIsDeleteModalOpen(false);
  };

  return (
    <div className="px-4">
      <SubCategoryHeader actions={headerActions} />
      <SubCategoryBody
        onViewOpenHandler={onViewOpenHandler}
        onViewCloseHandler={onViewCloseHandler}
        onEditOpenHandler={onEditOpenHandler}
        onDeleteOpenHandler={onDeleteOpenHandler}
        isViewModalOpen={isViewModalOpen}
        isGetSubCategoryLoading={isGetSubCategoryLoading}
        isGetSubCategoryError={isGetSubCategoryError}
        isGetSubCategorySuccess={isGetSubCategorySuccess}
        getSubCategoryData={getSubCategoryData?.data}
      />
      <AddNewSubCategoryModal
        isModalOpen={isCreateModalOpen}
        toggleCreateSubCategoryModal={toggleCreateSubCategoryModal}
      />
      <UpdateSubCategoryModal
        isEditModalOpen={isEditModalOpen}
        isGetSubCategoryLoading={isGetSubCategoryLoading}
        isGetSubCategoryError={isGetSubCategoryError}
        isGetSubCategorySuccess={isGetSubCategorySuccess}
        getSubCategoryData={getSubCategoryData?.data}
        subCategoryEditId={subCategoryEditId}
        onEditCloseHandler={onEditCloseHandler}
      />
      <DeleteSubCategoryModal
        isDeleteModalOpen={isDeleteModalOpen}
        subCategoryDeleteId={subCategoryDeleteId}
        onDeleteCloseHandler={onDeleteCloseHandler}
      />
    </div>
  );
};

export default SubCategoryContent;
