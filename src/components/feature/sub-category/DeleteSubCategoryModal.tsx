import React, { useEffect } from 'react';
import { useDeleteSubCategoryMutation } from '@/store/services/sub-category';
import { Button, Dialog, DialogContent, DialogTitle } from '@/components/ui';
import toast from 'react-hot-toast';

interface DeleteSubCategoryProps {
  isDeleteModalOpen: boolean;
  subCategoryDeleteId: number | string;
  onDeleteCloseHandler: () => void;
}

const DeleteSubCategoryModal: React.FC<DeleteSubCategoryProps> = ({
  isDeleteModalOpen,
  subCategoryDeleteId,
  onDeleteCloseHandler,
}) => {
  const [deleteSubCategory, { data, error, isLoading, isSuccess, isError }] =
    useDeleteSubCategoryMutation();

  const toggleSubCategoryDeleteModal = (open: boolean) => {
    onDeleteCloseHandler();
  };

  const deleteConfirmHandler = () => {
    deleteSubCategory(subCategoryDeleteId);
  };

  useEffect(() => {
    if (!isLoading) {
      if (isError && error) {
        let errorMessage = 'Something went wrong!';

        if ('data' in error) {
          errorMessage = (error.data as any)?.message || errorMessage;
        } else if ('message' in error) {
          errorMessage = error.message || errorMessage;
        }

        toast.error(errorMessage);
      }

      if (isSuccess) {
        let successMessage = 'Sub Category deleted successfully!';
        toast.success(data?.msg || successMessage);

        toggleSubCategoryDeleteModal(false);
      }
    }
  }, [isLoading, isError, isSuccess]);

  return (
    <Dialog open={isDeleteModalOpen} onOpenChange={toggleSubCategoryDeleteModal}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogTitle>Are you sure?</DialogTitle>
        <div className="space-y-2">
          <p>It will remove the sub category permanently!</p>
        </div>

        <div className="flex justify-end space-x-2 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => toggleSubCategoryDeleteModal(false)}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button onClick={() => deleteConfirmHandler()} disabled={isLoading}>
            {isLoading ? 'Deleting...' : 'Delete'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteSubCategoryModal;
