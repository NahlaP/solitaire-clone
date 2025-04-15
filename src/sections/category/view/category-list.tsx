"use client";

import React, { useEffect, useState } from 'react';
import { Box, Button, Card, Stack, Typography } from '@mui/material';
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
import awsAxios from 'src/utils/aws-axios';
import { CATEGORYAPI, ICategoryListItem } from 'src/types/official/category';
import CategoryDialog from './category-dialog';
import { toast } from 'sonner';

interface Category {
  id: string;
  name: string;
  isParent: boolean;
  parentId: string;
}

export default function CategoryList() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<Category | null>(null);

  // FETCH DATA
  useEffect(() => {
    const fetchData = async () => {
      const { data } = await awsAxios.get(CATEGORYAPI);

      const response = data as ICategoryListItem[];

      if (Array.isArray(response) && response.length > 0) {
        setCategories(() =>
          response.map((item) => {
            const splitItem = item.GSI1SK.split('#');
            const name = splitItem[1];
            const parent = splitItem[2];
            let parentId = '';

            if (parent !== 'ROOT') {
              parentId = 'CATEGORY#' + splitItem[3];
            }

            return {
              id: item.PK,
              name: name ? name.replace(/_/g, ' ') : '',
              isParent: parent === 'ROOT',
              parentId: parentId,
            };
          })
        );
      }
    };

    fetchData();
  }, []);

  const handleDelete = async () => {
    try {
      
      console.log(`${CATEGORYAPI}/${selectedRowIds[0] ? encodeURI(selectedRowIds[0]):""}`);

      const { data } = await awsAxios.delete(`${CATEGORYAPI}/${selectedRowIds[0] ? encodeURIComponent(selectedRowIds[0]):""}`, {
        data: {
          // TODO - ADD user ID
          userId: ""
        }
      });
      console.log(data);

      if (data.error) {
        toast.error(data.error);
      } else {
        setCategories(categories.filter((category) => !selectedRowIds.includes(category.id)));
        toast.success('Category deleted successfully');
      }

      setSelectedRowIds([]);
      setConfirmDeleteOpen(false);

    } catch (error) {
      toast.error("Error deleting category");
    }
    
  };

  const handleEdit = (id: string) => {
    const categoryToEdit = categories.find((category) => category.id === id);
    if (categoryToEdit) {
      setCurrentCategory(categoryToEdit);
      setEditMode(true);
      setDialogOpen(true);
    }
  };

  const handleAdd = () => {
    setCurrentCategory({ id: '', name: '', isParent: false, parentId: '' });
    setEditMode(false);
    setDialogOpen(true);
  };

  const handleSave = (category: Category) => {
    if (editMode) {
      setCategories(categories.map((cat) => (cat.id === category.id ? category : cat)));
    } else {
      setCategories([{ ...category }, ...categories]);
    }
    setDialogOpen(false);
    setCurrentCategory(null);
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
            onClick={handleAdd}
          >
            Add
          </Button>
          {/* {!!selectedRowIds.length && (
            <Button
              size="small"
              startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
              color="error"
              onClick={() => setConfirmDeleteOpen(true)}
            >
              Delete ({selectedRowIds.length})
            </Button>
          )} */}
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
      <CategoryDialog
        open={dialogOpen}
        editMode={editMode}
        currentCategory={currentCategory}
        categories={categories}
        onClose={() => setDialogOpen(false)}
        onSave={handleSave}
      />
    </>
  );
}