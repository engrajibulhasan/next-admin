import { AgImageRenderer } from '@/components/shared';
import { ViewButtonRenderer } from '@/components/shared/ag-grid/ViewButtonRenderer';
import { ColDef } from 'ag-grid-community';

export const columns: ColDef<any>[] = [
  {
    field: 'id',
    headerName: 'CATID',
    width: 100,
    maxWidth: 120,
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
    field: 'imageUrl',
    headerName: 'Image URL',
    hide: true,
  },

  {
    field: 'title',
    headerName: 'Category Title',
    flex: 3,
    filter: 'agTextColumnFilter',
    cellStyle: { lineHeight: '1.4' },
  },
  {
    field: 'body',
    headerName: 'Slug',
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
    width: 120,
    cellRenderer: ViewButtonRenderer,
    filter: false,
    sortable: false,
    resizable: false,
    pinned: 'right',
  },
];
