"use client";

import React, { useState } from 'react';
import { Box, Button, Card, CardHeader, Stack, Typography } from '@mui/material';
import {
  DataGrid,
  GridColDef,
  GridToolbarContainer,
  GridToolbarExport,
  GridToolbarFilterButton,
  GridToolbarColumnsButton,
  GridActionsCellItem,
} from '@mui/x-data-grid';
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog/confirm-dialog';

interface Category {
  id: string;
  name: string;
  isParent: boolean;
  parentId: string;
}

const initialCategories: Category[] = [
  { id: '1', name: 'F&B', isParent: true, parentId: '' },
  { id: '2', name: 'Fast Food', isParent: false, parentId: '1' },
];

export default function CategoryList() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  const handleDelete = () => {
    setCategories(categories.filter((category) => !selectedRowIds.includes(category.id)));
    setSelectedRowIds([]);
    setConfirmDeleteOpen(false);
  };

  const handleEdit = (id: string) => {
    const categoryToEdit = categories.find((category) => category.id === id);
    if (categoryToEdit) {
      console.log('Edit category:', categoryToEdit);
    }
  };

  const handleDeleteRow = (id: string) => {
    setSelectedRowIds([id]);
    setConfirmDeleteOpen(true);
  };

  const columns: GridColDef[] = [
    {
      field: 'name',
      headerName: 'Name',
      flex: 1,
      minWidth: 200,
    },
    {
      field: 'isParent',
      headerName: 'Is Parent',
      flex: 1,
      minWidth: 150,
      renderCell: (params) => (params.value ? 'Yes' : 'No'),
    },
    {
      field: 'parentId',
      headerName: 'Parent Category',
      flex: 1,
      minWidth: 200,
      renderCell: (params) =>
        params.value ? categories.find((category) => category.id === params.value)?.name || '' : '',
    },
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Actions',
      width: 180,
      getActions: (params) => [
        <GridActionsCellItem
          label="Edit"
          showInMenu
          icon={<Iconify icon="solar:pen-bold" />}
          onClick={() => handleEdit(params.id as string)}
        />,
        <GridActionsCellItem
          label="Delete"
          showInMenu
          icon={<Iconify icon="solar:trash-bin-trash-bold" />}
          onClick={() => handleDeleteRow(params.id as string)}
        />,
      ],
    },
  ];

  const renderToolbar = () => (
    <GridToolbarContainer>
      <Stack
        direction="row"
        textAlign="center"
        justifyContent="space-between"
        spacing={1}
        sx={{ flexGrow: 1 }}
      >
        <Typography variant="h6">Category List</Typography>
        <Stack direction="row" spacing={1}>
          <Button
            size="small"
            startIcon={<Iconify icon="mingcute:add-line" />}
            onClick={() => console.log('Add Category')}
          >
            Add
          </Button>
          {!!selectedRowIds.length && (
            <Button
              size="small"
              startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
              color="error"
              onClick={() => setConfirmDeleteOpen(true)}
            >
              Delete ({selectedRowIds.length})
            </Button>
          )}
          <GridToolbarColumnsButton />
          <GridToolbarFilterButton />
          <GridToolbarExport />
        </Stack>
      </Stack>
    </GridToolbarContainer>
  );

  return (
    <>
      <Card>
        <CardHeader title="Category List" />
        <DataGrid
          columns={columns}
          rows={categories}
          checkboxSelection
          disableRowSelectionOnClick
          pageSizeOptions={[5, 10, 25]}
          onRowSelectionModelChange={(newSelection) => setSelectedRowIds(newSelection as string[])}
          slots={{
            toolbar: renderToolbar,
          }}
        />
      </Card>
      <ConfirmDialog
        title="Delete"
        open={confirmDeleteOpen}
        onClose={() => setConfirmDeleteOpen(false)}
        content={
          <>
            Are you sure you want to delete <strong>{selectedRowIds.length}</strong> items?
          </>
        }
        action={<Button color="error" onClick={handleDelete}>Delete</Button>}
      />
    </>
  );
}