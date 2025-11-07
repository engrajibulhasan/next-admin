import React, { useEffect } from 'react';
import { useDeleteCategoryMutation } from '@/store/services/category';
import { Button, Dialog, DialogContent, DialogTitle, Label } from '@/components/ui';
import toast from 'react-hot-toast';

interface DeleteCategoryProps {
  isDeleteModalOpen: boolean;
  categoryDeleteId: number | string;
  onDeleteCloseHandler: () => void;
}

const DeleteCategoryModal: React.FC<DeleteCategoryProps> = ({
  isDeleteModalOpen,
  categoryDeleteId,
  onDeleteCloseHandler,
}) => {
  const [deleteCategory, { data, error, isLoading, isSuccess, isError }] =
    useDeleteCategoryMutation();

  const toggleCategoryDeleteModal = (open: boolean) => {
    onDeleteCloseHandler();
  };

  const deleteConfirmHandler = () => {
    deleteCategory(categoryDeleteId);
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
        let successMessage = 'Category deleted successfully!';
        toast.success(data?.msg || successMessage);

        toggleCategoryDeleteModal(false);
      }
    }
  }, [isLoading, isError, isSuccess]);

  return (
    <Dialog open={isDeleteModalOpen} onOpenChange={toggleCategoryDeleteModal}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogTitle>Are you sure?</DialogTitle>
        <div className="space-y-2">
          <p>It will remove the category permanently!</p>
        </div>

        <div className="flex justify-end space-x-2 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => toggleCategoryDeleteModal(false)}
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

export default DeleteCategoryModal;
