"use client";

import React, { useState } from 'react';
import { Box, Button, Card, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography, Checkbox, FormControlLabel, Autocomplete } from '@mui/material';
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

interface Company {
  id: string; // Unique identifier for the company
  name: string; // Name of the company
  isParentCompany: boolean; // Indicates if the company is a parent company
  isOrphan: boolean; // Indicates if the company is an orphan (no parent company)
  parentCompanyId: string; // ID of the parent company, if applicable
}

const initialCompanies: Company[] = [
  { id: '1', name: 'Company A', isParentCompany: true, isOrphan: false, parentCompanyId: '' },
  { id: '2', name: 'Company B', isParentCompany: false, isOrphan: false, parentCompanyId: '1' },
];

export default function CompanyList() {
  const [companies, setCompanies] = useState<Company[]>(initialCompanies);
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentCompany, setCurrentCompany] = useState<Company | null>(null);

  const handleDelete = () => {
    setCompanies(companies.filter((company) => !selectedRowIds.includes(company.id)));
    setSelectedRowIds([]);
    setConfirmDeleteOpen(false);
  };

  const handleEdit = (id: string) => {
    const companyToEdit = companies.find((company) => company.id === id);
    if (companyToEdit) {
      setCurrentCompany(companyToEdit);
      setEditMode(true);
      setDialogOpen(true);
    }
  };

  const handleAdd = () => {
    setCurrentCompany({ id: '', name: '', isParentCompany: false, isOrphan: false, parentCompanyId: '' });
    setEditMode(false);
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editMode && currentCompany) {
      setCompanies(companies.map((company) => (company.id === currentCompany.id ? currentCompany : company)));
    } else if (currentCompany) {
      setCompanies([...companies, { ...currentCompany, id: (companies.length + 1).toString() }]);
    }
    setDialogOpen(false);
    setCurrentCompany(null);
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
    },
    {
      field: 'isParentCompany',
      headerName: 'Is Parent Company',
      flex: 1,
      renderCell: (params) => (params.value ? 'Yes' : 'No'),
    },
    {
      field: 'isOrphan',
      headerName: 'Is Orphan',
      flex: 1,
      renderCell: (params) => (params.value ? 'Yes' : 'No'),
    },
    {
      field: 'parentCompanyId',
      headerName: 'Parent Company',
      flex: 1,
      renderCell: (params) =>
        params.value ? companies.find((company) => company.id === params.value)?.name || '' : '',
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
        <Typography variant="h6">Company List</Typography>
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
          rows={companies}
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
        <DialogTitle>{editMode ? 'Edit Company' : 'Add Company'}</DialogTitle>
        <DialogContent sx={{ width: 400 }}>
          <Stack spacing={2} pt={1}>
            <TextField
              label="Name"
              value={currentCompany?.name || ''}
              onChange={(e) => setCurrentCompany({ ...currentCompany!, name: e.target.value })}
              fullWidth
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={currentCompany?.isParentCompany || false}
                  onChange={(e) => setCurrentCompany({ ...currentCompany!, isParentCompany: e.target.checked })}
                />
              }
              label="Is Parent Company"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={currentCompany?.isOrphan || false}
                  onChange={(e) => setCurrentCompany({ ...currentCompany!, isOrphan: e.target.checked })}
                />
              }
              label="Is Orphan"
            />
            {!currentCompany?.isParentCompany && !currentCompany?.isOrphan && (
              <Autocomplete
                options={companies.filter((company) => company.isParentCompany)}
                getOptionLabel={(option) => option.name}
                value={companies.find((company) => company.id === currentCompany?.parentCompanyId) || null}
                onChange={(event, newValue) => {
                  setCurrentCompany({ ...currentCompany!, parentCompanyId: newValue?.id || '' });
                }}
                renderInput={(params) => <TextField {...params} label="Parent Company" fullWidth />}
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