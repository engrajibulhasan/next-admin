import { ColDef } from 'ag-grid-community';
import { ActionRenderer, AgImageRenderer } from '@/components/shared';

type ActionsColumnArgs = {
  onViewOpenHandler: (data: any) => void;
  onEditOpenHandler: (data: any) => void;
  onDeleteOpenHandler: (data: any) => void;
};

export const columns = ({
  onViewOpenHandler,
  onEditOpenHandler,
  onDeleteOpenHandler,
}: ActionsColumnArgs): ColDef<any>[] => {
  return [
    {
      field: 'id',
      headerName: 'Id',
      width: 60,
      maxWidth: 80,
      filter: false,
      sort: 'asc',
      cellStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
    },
    {
      colId: 'image',
      headerName: 'Image',
      width: 80,
      cellRenderer: AgImageRenderer,
      filter: false,
      sortable: false,
      resizable: false,
      cellStyle: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      },
    },
    {
      field: 'category_name',
      headerName: 'Category',
      flex: 2,
      filter: 'agTextColumnFilter',
      cellStyle: { lineHeight: '1.4' },
    },
    {
      field: 'sub_category_name',
      headerName: 'Title',
      flex: 2,
      filter: 'agTextColumnFilter',
      cellStyle: { lineHeight: '1.4' },
    },
    {
      field: 'sub_category_unique_id',
      headerName: 'Unique Id',
      flex: 1.5,
      filter: 'agTextColumnFilter',
      cellStyle: { lineHeight: '1.4' },
    },
    {
      field: 'code',
      headerName: 'Code',
      flex: 1,
      filter: 'agTextColumnFilter',
      cellStyle: { lineHeight: '1.4' },
    },
    {
      field: 'slug',
      headerName: 'Slug',
      flex: 1.5,
      filter: 'agTextColumnFilter',
      cellStyle: { lineHeight: '1.4' },
    },
    {
      field: 'status',
      headerName: 'Status',
      flex: 1,
      filter: 'agTextColumnFilter',
      cellStyle: { lineHeight: '1.4' },
    },
    {
      field: 'description',
      headerName: 'Description',
      flex: 3,
      filter: 'agTextColumnFilter',
      valueFormatter: (params) => {
        const text = params.value || '';
        return text.length > 100 ? text.substring(0, 50) + '...' : text;
      },
      cellStyle: { lineHeight: '1.4' },
    },
    {
      colId: 'actions',
      headerName: 'Actions',
      width: 162,
      cellRenderer: ActionRenderer,
      cellRendererParams: {
        onView: (rowData: any) => {
          onViewOpenHandler(rowData);
        },
        onEdit: (rowData: any) => {
          onEditOpenHandler(rowData);
        },
        onDelete: (rowData: any) => {
          onDeleteOpenHandler(rowData);
        },
      },
      filter: false,
      sortable: false,
      resizable: false,
      pinned: 'right',
    },
  ];
};
