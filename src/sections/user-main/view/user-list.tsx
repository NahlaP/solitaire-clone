"use client";

import React, { useState } from 'react';
import { Box, Button, Card, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Menu, MenuItem, Stack, Table, TableBody, TableCell, TableHead, TableRow, TextField, Select, InputLabel, FormControl } from '@mui/material';
import { DashboardContent } from 'src/layouts/dashboard';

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
  { id: '2', name: 'Jane Smith', address: '456 Elm St', contact: '987-654-3210', role: 'DESIGNER', status: 'for-verification' }
];

export default function UserList() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [newUser, setNewUser] = useState<User>({ id: '', name: '', address: '', contact: '', role: 'SMT', status: 'active' });
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  const handleClickOpen = () => {
    setEditMode(false);
    setNewUser({ id: '', name: '', address: '', contact: '', role: 'SMT', status: 'active' });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSave = () => {
    if (editMode) {
      setUsers(users.map(user => user.id === newUser.id ? newUser : user));
    } else {
      setUsers([...users, { ...newUser, id: (users.length + 1).toString() }]);
    }
    setOpen(false);
  };

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>, userId: string) => {
    setAnchorEl(event.currentTarget);
    setSelectedUserId(userId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedUserId(null);
  };

  const handleDelete = () => {
    setUsers(users.filter(user => user.id !== selectedUserId));
    handleMenuClose();
  };

  const handleEdit = () => {
    const userToEdit = users.find(user => user.id === selectedUserId);
    if (userToEdit) {
      setNewUser(userToEdit);
      setEditMode(true);
      setOpen(true);
    }
    handleMenuClose();
  };

  return (
    <DashboardContent>
      <Box display="flex" justifyContent="flex-end">
        <Button color='primary' variant="contained" onClick={handleClickOpen} sx={{ mb: 3 }}>Add User</Button>
      </Box>
      <Card sx={{ p: 0 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Address</TableCell>
              <TableCell>Contact</TableCell>
              <TableCell>Role</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map(user => (
              <TableRow key={user.id}>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.address}</TableCell>
                <TableCell>{user.contact}</TableCell>
                <TableCell sx={{textTransform: "capitalize"}}>{user.role.replace(/-/g," ")}</TableCell>
                <TableCell sx={{textTransform: "capitalize"}}>{user.status.replace(/-/g," ")}</TableCell>
                <TableCell>
                  <IconButton onClick={(event) => handleMenuClick(event, user.id)} sx={{height: 32, width: 32}}>
                    +
                  </IconButton>
                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl) && selectedUserId === user.id}
                    onClose={handleMenuClose}
                  >
                    <MenuItem onClick={handleEdit}>Edit</MenuItem>
                    <MenuItem onClick={handleDelete}>Delete</MenuItem>
                  </Menu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <Dialog open={open} onClose={handleClose}>
          <DialogTitle sx={{}}>{editMode ? "Edit User" : "Add New User"}</DialogTitle>
          <DialogContent sx={{width: "400px"}}>
            <Stack spacing={2} pt={1}>
              <TextField
                label="Name"
                value={newUser.name}
                onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                fullWidth
              />
              <TextField
                label="Address"
                value={newUser.address}
                onChange={(e) => setNewUser({ ...newUser, address: e.target.value })}
                fullWidth
              />
              <TextField
                label="Contact"
                value={newUser.contact}
                onChange={(e) => setNewUser({ ...newUser, contact: e.target.value })}
                fullWidth
              />
              <FormControl fullWidth>
                <InputLabel>Role</InputLabel>
                <Select
                  value={newUser.role}
                  onChange={(e) => setNewUser({ ...newUser, role: e.target.value as User['role'] })}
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
                  value={newUser.status}
                  onChange={(e) => setNewUser({ ...newUser, status: e.target.value as User['status'] })}
                >
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="for-verification">For Verification</MenuItem>
                </Select>
              </FormControl>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button onClick={handleSave}>{editMode ? "Update" : "Save"}</Button>
          </DialogActions>
        </Dialog>
      </Card>
    </DashboardContent>
  );
}