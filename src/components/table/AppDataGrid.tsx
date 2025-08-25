

'use client';

import * as React from 'react';
import { DataGrid, DataGridProps, GridToolbarProps, GridValidRowModel } from '@mui/x-data-grid';
import ListToolbar, { ListToolbarProps } from './ListToolbar';

type AppDataGridProps<R extends GridValidRowModel = any> =
  Omit<DataGridProps<R>, 'slots' | 'slotProps' | 'initialState' | 'pageSizeOptions'> & {
    // toolbar props (custom)
    title?: ListToolbarProps['title'];
    onAdd?: ListToolbarProps['onAdd'];
    addLabel?: ListToolbarProps['addLabel'];
    showColumnsButton?: ListToolbarProps['showColumnsButton'];
    showFilterButton?: ListToolbarProps['showFilterButton'];
    quickFilterPlaceholder?: ListToolbarProps['quickFilterPlaceholder'];
    rightExtra?: ListToolbarProps['rightExtra'];
    // pagination
    pageSize?: number; 

    initialState?: DataGridProps<R>['initialState'];
    slotProps?: DataGridProps<R>['slotProps'];
  };

export default function AppDataGrid<R extends GridValidRowModel = any>({
  title,
  onAdd,
  addLabel,
  showColumnsButton,
  showFilterButton,
  quickFilterPlaceholder,
  rightExtra,
  pageSize = 50,
  initialState,
  slotProps,
  autoHeight = true,
  ...rest
}: AppDataGridProps<R>) {

  const mergedInitialState = React.useMemo(() => {
    const defaults = { pagination: { paginationModel: { pageSize, page: 0 } } };
    return {
      ...initialState,
      pagination: { ...defaults.pagination, ...(initialState as any)?.pagination },
    };
  }, [initialState, pageSize]);


  const ToolbarWrapper = React.useMemo(() => {
    const Comp: React.FC<GridToolbarProps> = () => (
      <ListToolbar
        title={title}
        onAdd={onAdd}
        addLabel={addLabel}
        showColumnsButton={showColumnsButton}
        showFilterButton={showFilterButton}
        quickFilterPlaceholder={quickFilterPlaceholder}
        rightExtra={rightExtra}
      />
    );
    return Comp;
  }, [
    title,
    onAdd,
    addLabel,
    showColumnsButton,
    showFilterButton,
    quickFilterPlaceholder,
    rightExtra,
  ]);

  return (
    <DataGrid
      autoHeight={autoHeight}
      initialState={mergedInitialState}
      pageSizeOptions={[pageSize]}
      slots={{ toolbar: ToolbarWrapper }}

      slotProps={{
        basePopper: { placement: 'bottom-end' },
        ...slotProps,
      }}
      {...rest}
    />
  );
}
