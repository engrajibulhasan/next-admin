import React, { useEffect, useRef, useState } from 'react';
import { useCreateCategoryMutation, useGetCategoryQuery } from '@/store/services/category';
import { CategoryFormType, categorySchema } from '@/validations/categorySchema';
import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import { Controller, useForm } from 'react-hook-form';
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  Input,
  Label,
  Textarea,
} from '@/components/ui';
import toast from 'react-hot-toast';
import { CategoryType } from '@/types';

interface AddNewCategoryProps {
  isModalOpen: boolean;
  toggleCreateCategoryModal: (open: boolean) => void;
}

const AddNewCategoryModal: React.FC<AddNewCategoryProps> = ({
  isModalOpen,
  toggleCreateCategoryModal,
}) => {
  const [createCategory, { data, error, isLoading, isSuccess, isError }] =
    useCreateCategoryMutation();

  const {
    register,
    handleSubmit,
    setError,
    watch,
    getValues,
    reset,
    control,
    formState: { errors },
  } = useForm<CategoryFormType>({ resolver: zodResolver(categorySchema) });

  const [imagePreview, setImagePreview] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const image = watch('image');

  const categorySubmitHandler = async (data: CategoryFormType) => {
    const image = data.image instanceof FileList ? data.image[0] : data.image;

    const formData = new FormData();

    (Object.keys(data) as (keyof CategoryFormType)[]).forEach((key) => {
      const value = data[key];

      if (key === 'image') {
        formData.append(key, image);
      } else {
        formData.append(key, `${value || ''}`);
      }
    });

    createCategory(formData);
  };

  const toggleCategoryModal = (open: boolean) => {
    toggleCreateCategoryModal(open);
    reset();
    setImagePreview(null);
  };

  useEffect(() => {
    if (image) {
      const file = image instanceof FileList ? image[0] : image;

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, [image]);

  useEffect(() => {
    if (!isLoading) {
      if (isError && error) {
        let errorMessage = 'Something went wrong!';

        if ('data' in error) {
          errorMessage = (error.data as any)?.msg || errorMessage;
        } else if ('message' in error) {
          errorMessage = error.message || errorMessage;
        }

        toast.error(errorMessage);
      }

      if (isSuccess) {
        let successMessage = 'Category created successfully!';
        toast.success(data?.msg || successMessage);
        toggleCategoryModal(false);
      }
    }
  }, [isLoading, isError, isSuccess]);

  return (
    <Dialog open={isModalOpen} onOpenChange={toggleCategoryModal}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            Add Category
            <Badge variant="secondary">New</Badge>
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(categorySubmitHandler)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="image">Image*</Label>
            <Controller
              render={({ field: { onChange, value, ...field } }) => (
                <Input
                  {...field}
                  ref={fileInputRef}
                  onChange={(e) => {
                    onChange(e.target.files);
                  }}
                  id="image"
                  type="file"
                  accept="image/*"
                  className="hidden"
                />
              )}
              name="image"
              control={control}
            />

            <div className="flex flex-col items-center space-y-3">
              {imagePreview ? (
                <div className="relative w-32 h-32 border rounded-md overflow-hidden">
                  <Image src={imagePreview} alt="Category preview" fill className="object-cover" />
                </div>
              ) : (
                <div
                  className="w-32 h-32 border-2 border-dashed border-gray-300 rounded-md flex items-center justify-center cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <span className="text-gray-500 text-sm">Click to upload</span>
                </div>
              )}

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                {imagePreview ? 'Change Image' : 'Select Image'}
              </Button>
            </div>

            {errors.image && <p className="text-sm text-red-500">{errors.image.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="category_name">Title *</Label>
            <Controller
              render={({ field }) => (
                <Input
                  {...field}
                  id="category_name"
                  placeholder="Enter category title"
                  className={errors.category_name ? 'border-red-500' : ''}
                />
              )}
              name="category_name"
              control={control}
            />

            {errors.category_name && (
              <p className="text-sm text-red-500">{errors.category_name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Controller
              render={({ field }) => (
                <Textarea
                  {...field}
                  rows={3}
                  id="description"
                  placeholder="Enter category description"
                  className={errors.description ? 'border-red-500' : ''}
                />
              )}
              name="description"
              control={control}
            />

            {errors.description && (
              <p className="text-sm text-red-500">{errors.description.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="code">Code*</Label>
            <Controller
              render={({ field }) => (
                <Input
                  {...field}
                  id="code"
                  placeholder="Enter category code"
                  className={errors.code ? 'border-red-500' : ''}
                />
              )}
              name="code"
              control={control}
            />

            {errors.code && <p className="text-sm text-red-500">{errors.code.message}</p>}
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => toggleCategoryModal(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Creating...' : 'Create'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddNewCategoryModal;
