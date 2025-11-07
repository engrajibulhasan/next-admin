import { AgGridTableSkeleton } from '@/components/skeleton';
import { SubCategoryType } from '@/types/apiResponseTypes/subCategoryTypes';
import { FC } from 'react';

import Image from 'next/image';
import { AgGrid } from '../../shared';
import { Badge, Button, Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui';
import { useGetSubCategoriesQuery } from '@/store/services/sub-category';
import { columns } from './SubCategoryTableDef';

type Props = {
  onViewOpenHandler: (data: any) => void;
  onViewCloseHandler: () => void;
  onEditOpenHandler: (data: any) => void;
  onDeleteOpenHandler: (data: any) => void;
  isViewModalOpen: boolean;
  isGetSubCategoryLoading: boolean;
  isGetSubCategoryError: boolean;
  isGetSubCategorySuccess: boolean;
  getSubCategoryData: SubCategoryType | undefined;
};

const SubCategoryBody: FC<Props> = ({
  onViewOpenHandler,
  onViewCloseHandler,
  onEditOpenHandler,
  onDeleteOpenHandler,
  isViewModalOpen,
  getSubCategoryData,
  isGetSubCategoryLoading,
  isGetSubCategoryError,
  isGetSubCategorySuccess,
}) => {
  const res = useGetSubCategoriesQuery();
  const { isLoading, isError, isSuccess, error, data } = res;

  if (isLoading) return <AgGridTableSkeleton columns={10} />;

  if (!isLoading && isError)
    return (
      <div className="p-4">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          `${'Something went wrong'}. No data found.`
        </div>
      </div>
    );

  return (
    <div>
      <AgGrid<SubCategoryType>
        gridId="sub-categories-grid"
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
            fileName: 'sub-categories.csv',
          },
          defaultExcelExportParams: {
            fileName: 'sub-categories.xlsx',
          },
          rowHeight: 80,
        }}
        pageSize={5}
      />

      <Dialog open={isViewModalOpen} onOpenChange={onViewCloseHandler}>
        <DialogContent className="sm:max-w-[400px]">
          {isGetSubCategoryLoading && 'Loading...'}
          {!isGetSubCategoryLoading && isGetSubCategoryError && 'Something went wrong!'}

          {!isGetSubCategoryLoading &&
            !isGetSubCategoryError &&
            isGetSubCategorySuccess &&
            getSubCategoryData && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    {getSubCategoryData?.sub_category_name &&
                      getSubCategoryData.sub_category_name.substring(0, 20)}
                    <Badge variant="default">Active</Badge>
                  </DialogTitle>
                </DialogHeader>

                <div className="space-y-4">
                  <div className="flex flex-col gap-4">
                    <Image
                      src={`${getSubCategoryData?.image}`}
                      alt="Sub-category"
                      width={260}
                      height={160}
                      className="rounded"
                      unoptimized
                    />
                    <div>
                      <h3 className="font-semibold">Details</h3>
                      <p className="text-sm">{getSubCategoryData?.description}</p>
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

export default SubCategoryBody;
