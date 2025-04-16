"use client";

import React, { useEffect, useState } from 'react';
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
import CompanyDialog from './company-dialog';
import { toast } from 'sonner';
import awsAxios from 'src/utils/aws-axios';
import { COMPANYAPI, extractCompanyData, ICompanyList } from 'src/types/official/company';

export interface Company {
  id: string; // Unique identifier for the company
  name: string; // Name of the company
  isParentCompany: boolean; // Indicates if the company is a parent company
  isOrphan: boolean; // Indicates if the company is an orphan (no parent company)
  parentCompanyId: string; // ID of the parent company, if applicable
}


export default function CompanyList() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentCompany, setCurrentCompany] = useState<Company | null>(null);

  // FETCH COMPANIES FROM API
  useEffect(() => {

    const fetchCompanies = async () => {
      try {
        const { data } = await awsAxios.get(COMPANYAPI);

        const response = data as ICompanyList[];

        if (Array.isArray(response) && response.length > 0) {
          const transformedCompanies: Company[] = response.map((item) => {
            const parsedData = extractCompanyData(item.GSI1SK);

            return {
              id: item.PK, // Use the primary key as the unique identifier
              name: parsedData.name, // Extracted name
              isParentCompany: parsedData.type === 'PARENT', // Determine if it's a parent company
              isOrphan: parsedData.type === 'ORPHAN', // Determine if it's an orphan
              parentCompanyId: parsedData.parentId || '', // Extract parent company ID or set to empty
            };
          });

          setCompanies(transformedCompanies);
        }
      } catch (error) {
        toast.error('Failed to fetch companies');
      }
    }

    fetchCompanies();

  }, [])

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

  const handleSave = (company: Company) => {
    if (editMode) {
      setCompanies(companies.map((c) => (c.id === company.id ? company : c)));
    } else {
      setCompanies([...companies, { ...company, id: (companies.length + 1).toString() }]);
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
      <CompanyDialog
        open={dialogOpen}
        editMode={editMode}
        currentCompany={currentCompany}
        companies={companies}
        onClose={() => setDialogOpen(false)}
        onSave={handleSave}
        setCurrentCompany={setCurrentCompany}
      />
    </>
  );
}