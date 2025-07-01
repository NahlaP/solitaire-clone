'use client';

import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Card,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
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
import UserDialog from './user-dialog';
import { toast } from 'sonner';
import awsAxios from 'src/utils/aws-axios';
import { IUserList, USERAPI } from 'src/types/official/user';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: 'SMT' | 'CAR' | 'LEAD' | 'DELIVERY' | 'DESIGNER' | 'TAR' | 'LEASING' | 'MEP';
}

export default function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentUser, setCurrentUser] = useState<string | null>(null);

  // fetch user list
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const { data } = await awsAxios.get(USERAPI);

        const response = data as IUserList[];

        if (Array.isArray(response) && response.length > 0) {
          setUsers(() =>
            response.map((item) => ({
              id: item.PK,
              firstName: item.firstName,
              lastName: item.lastName,
              email: item.email,
              role: item.role as User['role'],
            }))
          );
        }
      } catch (err) {
        toast.error('Error fetching users');
      }
    };

    fetchUsers();
  }, []);

  const handleDelete = async () => {
    try {
      const { data } = await awsAxios.delete(
        `${USERAPI}/${selectedRowIds[0] ? encodeURIComponent(selectedRowIds[0]) : ''}`,
        {
          data: {
            // TODO - Add userId to delete
            userId: '',
          },
        }
      );

      if ('error' in data) {
        toast.error(data.error);
      } else {
        setUsers(users.filter((user) => !selectedRowIds.includes(user.id)));
        toast.success('User deleted successfully');
      }
    } catch (err) {
      toast.error('Error deleting users');
    } finally {
      setSelectedRowIds([]);
      setConfirmDeleteOpen(false);
    }
  };

  const handleEdit = (id: string) => {
    const userToEdit = users.find((user) => user.id === id);
    if (userToEdit) {
      setCurrentUser(userToEdit.id);
      setEditMode(true);
      setDialogOpen(true);
    }
  };

  const handleAdd = () => {
    setEditMode(false);
    setDialogOpen(true);
  };

  const handleSave = (user: User) => {
    if (editMode) {
      setUsers(users.map((u) => (u.id === user.id ? user : u)));
    } else {
      setUsers([user, ...users]);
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
      renderCell: (params) => params.row.firstName + ' ' + params.row.lastName,
    },
    {
      field: 'email',
      headerName: 'Email',
      flex: 1,
      minWidth: 200,
    },
    {
      field: 'role',
      headerName: 'Role',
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
          <Button size="small" startIcon={<Iconify icon="mingcute:add-line" />} onClick={handleAdd}>
            Add
          </Button>
          <GridToolbarColumnsButton />
          <GridToolbarFilterButton />
          {/* <GridToolbarExport /> */}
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
        action={
          <Button color="error" onClick={handleDelete}>
            Delete
          </Button>
        }
      />
      <UserDialog
        open={dialogOpen}
        editMode={editMode}
        currentUser={currentUser}
        onClose={() => setDialogOpen(false)}
        onSave={handleSave}
      />
    </>
  );
}
