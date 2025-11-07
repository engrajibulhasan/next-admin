'use client';

import Image from 'next/image';
import { FC } from 'react';

import { AgGrid } from '../../shared';
import { columns } from './CategoryTableDef';
import { useGetCategoriesQuery } from '@/store/services/category';
import { AgGridTableSkeleton } from '@/components/skeleton';
import { CategoryType } from '@/types';
import { Badge, Button, Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui';

type Props = {
  onViewOpenHandler: (data: any) => void;
  onViewCloseHandler: () => void;
  onEditOpenHandler: (data: any) => void;
  onDeleteOpenHandler: (data: any) => void;
  isViewModalOpen: boolean;
  isGetCategoryLoading: boolean;
  isGetCategoryError: boolean;
  isGetCategorySuccess: boolean;
  getCategoryData: CategoryType | undefined;
};

export const CategoryBody: FC<Props> = ({
  onViewOpenHandler,
  onViewCloseHandler,
  onEditOpenHandler,
  onDeleteOpenHandler,
  isViewModalOpen,
  getCategoryData,
  isGetCategoryLoading,
  isGetCategoryError,
  isGetCategorySuccess,
}) => {
  const res = useGetCategoriesQuery();
  const { isLoading, isError, isSuccess, error, data } = res;

  if (isLoading) return <AgGridTableSkeleton columns={9} />;

  if (!isLoading && isError)
    return (
      <div className="p-4">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          `${'Something went wrong'}. No data found.
        </div>
      </div>
    );

  return (
    <div>
      <AgGrid<CategoryType>
        gridId="posts-grid"
        columnDefs={columns({
          onViewOpenHandler,
          onEditOpenHandler,
          onDeleteOpenHandler,
        })}
        rowData={data?.data || []}
        height="700px"
        pagination={true}
        gridOptions={{
          defaultCsvExportParams: {
            fileName: 'categories.csv',
          },
          defaultExcelExportParams: {
            fileName: 'categories.xlsx',
          },
          rowHeight: 80,
        }}
        pageSize={5}
      />

      <Dialog open={isViewModalOpen} onOpenChange={onViewCloseHandler}>
        <DialogContent className="sm:max-w-[400px]">
          {isGetCategoryLoading && 'Loading...'}
          {!isGetCategoryLoading && isGetCategoryError && 'Something went wrong!'}

          {!isGetCategoryLoading &&
            !isGetCategoryError &&
            isGetCategorySuccess &&
            getCategoryData && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    {getCategoryData?.category_name &&
                      getCategoryData.category_name.substring(0, 20)}
                    <Badge variant="default">Active</Badge>
                  </DialogTitle>
                </DialogHeader>

                <div className="space-y-4">
                  <div className="flex flex-col gap-4">
                    <Image
                      src={`${getCategoryData?.image}`}
                      alt="Panjabi"
                      width={260}
                      height={160}
                      className="rounded"
                      unoptimized
                    />
                    <div>
                      <h3 className="font-semibold">Detail</h3>
                      <p className="text-sm">{getCategoryData?.description}</p>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-4">
                    <Button
                      variant="outline"
                      onClick={() => {
                        onViewCloseHandler();
                      }}
                    >
                      Close
                    </Button>
                  </div>
                </div>
              </>
            )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
