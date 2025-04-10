"use client";

import React, { useState } from 'react';
import { Box, Button, Card, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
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

interface User {
  id: string;
  name: string;
  address: string;
  contact: string;
  role: "SMT" | "CAR" | "LEAD" | "DELIVERY" | "DESIGNER" | "TAR" | "LEASING";
  status: "active" | "for-verification";
}

const initialUsers: User[] = [
  { id: '1', name: 'John Doe', address: '123 Main St', contact: '123-456-7890', role: 'LEAD', status: 'active' },
  { id: '2', name: 'Jane Smith', address: '456 Elm St', contact: '987-654-3210', role: 'DESIGNER', status: 'for-verification' },
];

export default function UserList() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleDelete = () => {
    setUsers(users.filter((user) => !selectedRowIds.includes(user.id)));
    setSelectedRowIds([]);
    setConfirmDeleteOpen(false);
  };

  const handleEdit = (id: string) => {
    const userToEdit = users.find((user) => user.id === id);
    if (userToEdit) {
      setCurrentUser(userToEdit);
      setEditMode(true);
      setDialogOpen(true);
    }
  };

  const handleAdd = () => {
    setCurrentUser({ id: '', name: '', address: '', contact: '', role: 'SMT', status: 'active' });
    setEditMode(false);
    setDialogOpen(true);
  };

  const handleSave = () => {
    if (editMode && currentUser) {
      setUsers(users.map((user) => (user.id === currentUser.id ? currentUser : user)));
    } else if (currentUser) {
      setUsers([...users, { ...currentUser, id: (users.length + 1).toString() }]);
    }
    setDialogOpen(false);
    setCurrentUser(null);
  };

  const columns: GridColDef[] = [
    {
      field: 'name',
      headerName: 'Name',
      flex: 1,
      minWidth: 200,
    },
    {
      field: 'address',
      headerName: 'Address',
      flex: 1,
      minWidth: 200,
    },
    {
      field: 'contact',
      headerName: 'Contact',
      flex: 1,
      minWidth: 150,
    },
    {
      field: 'role',
      headerName: 'Role',
      flex: 1,
      minWidth: 150,
      renderCell: (params) => params.value.replace(/-/g, ' ').toUpperCase(),
    },
    {
      field: 'status',
      headerName: 'Status',
      flex: 1,
      minWidth: 150,
      renderCell: (params) => params.value.replace(/-/g, ' ').toUpperCase(),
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
          onClick={() => {
            setSelectedRowIds([params.id as string]);
            setConfirmDeleteOpen(true);
          }}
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
        <Typography variant="h6">User List</Typography>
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
          rows={users}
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
        <DialogTitle>{editMode ? 'Edit User' : 'Add User'}</DialogTitle>
        <DialogContent sx={{ width: 400 }}>
          <Stack spacing={2} pt={1}>
            <TextField
              label="Name"
              value={currentUser?.name || ''}
              onChange={(e) => setCurrentUser({ ...currentUser!, name: e.target.value })}
              fullWidth
            />
            <TextField
              label="Address"
              value={currentUser?.address || ''}
              onChange={(e) => setCurrentUser({ ...currentUser!, address: e.target.value })}
              fullWidth
            />
            <TextField
              label="Contact"
              value={currentUser?.contact || ''}
              onChange={(e) => setCurrentUser({ ...currentUser!, contact: e.target.value })}
              fullWidth
            />
            <FormControl fullWidth>
              <InputLabel>Role</InputLabel>
              <Select
                value={currentUser?.role || ''}
                onChange={(e) => setCurrentUser({ ...currentUser!, role: e.target.value as User['role'] })}
              >
                <MenuItem value="SMT">SMT</MenuItem>
                <MenuItem value="CAR">CAR</MenuItem>
                <MenuItem value="LEAD">LEAD</MenuItem>
                <MenuItem value="DELIVERY">DELIVERY</MenuItem>
                <MenuItem value="DESIGNER">DESIGNER</MenuItem>
                <MenuItem value="TAR">TAR</MenuItem>
                <MenuItem value="LEASING">LEASING</MenuItem>
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={currentUser?.status || ''}
                onChange={(e) => setCurrentUser({ ...currentUser!, status: e.target.value as User['status'] })}
              >
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="for-verification">For Verification</MenuItem>
              </Select>
            </FormControl>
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