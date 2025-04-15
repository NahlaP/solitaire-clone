"use client";

import React, { useEffect, useState } from 'react';
import { Box, Button, Card, CardHeader, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography, Checkbox, FormControlLabel, Autocomplete } from '@mui/material';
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

      // map item and put in state
      if (Array.isArray(response) && response.length >  0) {
        setCategories(() => response.map(item => {

          const splitItem = item.GSI1SK.split('#');

          const name = splitItem[1];
          const parent = splitItem[2];
          let parentId = "";

          if (parent !== "ROOT") {
            parentId = "CATEGORY#" + splitItem[3];
          }

          return {
            id: item.PK,
            name: name ? name.replace(/_/g, ' ') : '',
            isParent: parent === "ROOT",
            parentId: parentId
          }
        }))
      }
    }

    fetchData();
    
  }, []);

  const handleDelete = () => {
    setCategories(categories.filter((category) => !selectedRowIds.includes(category.id)));
    setSelectedRowIds([]);
    setConfirmDeleteOpen(false);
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

  const handleSave = () => {
    if (editMode && currentCategory) {
      setCategories(categories.map((category) => (category.id === currentCategory.id ? currentCategory : category)));
    } else if (currentCategory) {
      setCategories([...categories, { ...currentCategory, id: (categories.length + 1).toString() }]);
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
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
        <DialogTitle>{editMode ? 'Edit Category' : 'Add Category'}</DialogTitle>
        <DialogContent sx={{ width: 400 }}>
          <Stack spacing={2} pt={1}>
            <TextField
              label="Name"
              value={currentCategory?.name || ''}
              onChange={(e) => setCurrentCategory({ ...currentCategory!, name: e.target.value })}
              fullWidth
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={currentCategory?.isParent || false}
                  onChange={(e) => setCurrentCategory({ ...currentCategory!, isParent: e.target.checked })}
                />
              }
              label="Is Parent"
            />
            {!currentCategory?.isParent && (
              <Autocomplete
                options={categories.filter((category) => category.isParent)}
                getOptionLabel={(option) => option.name}
                value={categories.find((category) => category.id === currentCategory?.parentId) || null}
                onChange={(event, newValue) => {
                  setCurrentCategory({ ...currentCategory!, parentId: newValue?.id || '' });
                }}
                renderInput={(params) => <TextField {...params} label="Parent Category" fullWidth />}
              />
            )}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSave} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}