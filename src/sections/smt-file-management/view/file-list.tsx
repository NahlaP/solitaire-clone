'use client';

import { useEffect, useState } from 'react';

// mui
import { Card, Stack, Button, Typography } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import {
  DataGrid,
  GridColDef,
  GridRowSelectionModel,
  GridActionsCellItem,
  GridToolbarContainer,
  GridToolbarFilterButton,
  GridToolbarColumnsButton,
} from '@mui/x-data-grid';

// components
import { Iconify } from 'src/components/iconify';
import { ConfirmDialog } from 'src/components/custom-dialog/confirm-dialog';

import FileDialog from 'src/sections/smt-file-management/view/file-dialog';
import { IFile } from 'src/types/official/file';
import { useFileStore } from 'src/store/useFileStore';
// import filesData from 'src/_mock/files/files.json';

export default function FileList() {
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);
  const [files, setFiles] = useState<IFile[]>();
  const { files:response, deleteFile } = useFileStore();
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [currentFile, setCurrentFile] = useState<string | null>(null);

  const handleUpload = () => {
    setDialogOpen(true);
  };

  const handleSave = () => {
    return void Function;
  };


  const columns: GridColDef[] = [
    {
      field: 'fileName',
      headerName: 'File Name',
      flex: 1,
      minWidth: 260,
      filterable: true,
      hideable: false,
    },
    {
      field: "documentType",
      headerName: "Document Type",
      flex: 1,
      minWidth: 150,
      filterable: true,
      hideable: false,
    },
    {
      field: 'downloadUrl',
      headerName: 'File URL',
      flex: 1,
      filterable: true,
    },
    {
      field: 'uploadedByName',
      headerName: 'Uploaded By',
      flex: 1,
      filterable: true,
    },
    {
      field: 'uploadedAt',
      headerName: 'Date Uploaded',
      flex: 1,
      filterable: true,
    },
    {
      field: 'actions',
      type: 'actions',
      disableColumnMenu: true,
      sortable: false,
      filterable: false,
      align: 'right',
      headerAlign: 'right',
      getActions: (params: { row: IFile }) => [
        <GridActionsCellItem
          label="Delete"
          showInMenu
          icon={<Iconify icon="solar:trash-bin-trash-bold" />}
          onClick={() => deleteFile(params.row.fileKey)}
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
        <Typography variant="h6">File List</Typography>
        <Stack direction="row" spacing={1}>
          <Button
            size="small"
            startIcon={<Iconify icon="eva:cloud-upload-fill" />}
            onClick={handleUpload}
          >
            Upload File
          </Button>
          <GridToolbarColumnsButton />
          <GridToolbarFilterButton />
        </Stack>
      </Stack>
    </GridToolbarContainer>
  );

  return (
    <>
      <Card>
        <DataGrid
          columns={columns}
          rows={response}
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
        action={<Button color="error">Delete</Button>}
      />
      <FileDialog
        open={dialogOpen}
        currentFile={currentFile}
        onClose={() => setDialogOpen(false)}
        onSave={handleSave}
      />
    </>
  );
}
