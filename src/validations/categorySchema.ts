import z from 'zod';
import { uploadImage } from '@/constants';

export const categorySchema = z.object({
  category_name: z.string({ message: 'Title is required' }),
  code: z.string({ message: 'Code is required' }),
  // image: z
  //   .instanceof(FileList, { message: 'Image is required.' })
  //   .refine((files) => files.length > 0, { message: 'Image is required.' })
  //   .refine((files) => files[0].size <= uploadImage.MAX_SIZE, { message: 'Max image size is 5MB.' })
  //   .refine((files) => uploadImage.ACCEPTED_TYPES.includes(files[0].type), {
  //     message: 'Only .jpeg, .jpg, .png, .webp formats are supported.',
  //   }),
  image: z
    .custom<FileList>(
      (val) => {
        if (typeof window === 'undefined') return true; // SSR safe
        return val instanceof FileList && val.length > 0;
      },
      { message: 'Image is required.' }
    )
    .refine(
      (files) =>
        typeof window === 'undefined' ||
        (files instanceof FileList && files[0].size <= uploadImage.MAX_SIZE),
      { message: 'Max image size is 5MB.' }
    )
    .refine(
      (files) =>
        typeof window === 'undefined' ||
        (files instanceof FileList && uploadImage.ACCEPTED_TYPES.includes(files[0].type)),
      { message: 'Only .jpeg, .jpg, .png, .webp formats are supported.' }
    ),
  description: z.string().optional(),
});

export const updateCategorySchema = categorySchema.extend({
  image: categorySchema.shape.image.optional(),
});
export type CategoryFormType = z.infer<typeof categorySchema>;
export type UpdateCategoryFormType = z.infer<typeof updateCategorySchema>;
