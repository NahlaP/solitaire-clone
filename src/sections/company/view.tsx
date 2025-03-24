"use client";

import React, { useState } from 'react';
import { Box, Button, Card, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Menu, MenuItem, Stack, Table, TableBody, TableCell, TableHead, TableRow, TextField, Checkbox, FormControlLabel, Select, InputLabel, FormControl } from '@mui/material';
import { DashboardContent } from 'src/layouts/dashboard';

interface Company {
  id: string;
  name: string;
  address: string;
  email: string;
  phone: string;
  isParent: boolean;
  parentId: string;
}

const initialCompanies: Company[] = [
  { id: '1', name: 'Company A', address: '123 Main St', email: 'companya@example.com', phone: '123-456-7890', isParent: true, parentId: '' },
  { id: '2', name: 'Company B', address: '456 Elm St', email: 'companyb@example.com', phone: '987-654-3210', isParent: false, parentId: '1' }
];

export default function Company() {
  const [companies, setCompanies] = useState<Company[]>(initialCompanies);
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [newCompany, setNewCompany] = useState<Company>({ id: '', name: '', address: '', email: '', phone: '', isParent: false, parentId: '' });
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null);

  const handleClickOpen = () => {
    setEditMode(false);
    setNewCompany({ id: '', name: '', address: '', email: '', phone: '', isParent: false, parentId: '' });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSave = () => {
    if (editMode) {
      setCompanies(companies.map(company => company.id === newCompany.id ? newCompany : company));
    } else {
      setCompanies([...companies, { ...newCompany, id: (companies.length + 1).toString() }]);
    }
    setOpen(false);
  };

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>, companyId: string) => {
    setAnchorEl(event.currentTarget);
    setSelectedCompanyId(companyId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedCompanyId(null);
  };

  const handleDelete = () => {
    setCompanies(companies.filter(company => company.id !== selectedCompanyId));
    handleMenuClose();
  };

  const handleEdit = () => {
    const companyToEdit = companies.find(company => company.id === selectedCompanyId);
    if (companyToEdit) {
      setNewCompany(companyToEdit);
      setEditMode(true);
      setOpen(true);
    }
    handleMenuClose();
  };

  return (
    <DashboardContent>
      <Box display="flex" justifyContent="flex-end">
        <Button color='primary' variant="contained" onClick={handleClickOpen} sx={{ mb: 3 }}>Add Company</Button>
      </Box>
      <Card sx={{ p: 0 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Address</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Is Parent</TableCell>
              <TableCell>Parent Company</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {companies.map(company => (
              <TableRow key={company.id}>
                <TableCell>{company.name}</TableCell>
                <TableCell>{company.address}</TableCell>
                <TableCell>{company.email}</TableCell>
                <TableCell>{company.phone}</TableCell>
                <TableCell>{company.isParent ? 'Yes' : 'No'}</TableCell>
                <TableCell>{company.isParent ? '' : companies.find(c => c.id === company.parentId)?.name}</TableCell>
                <TableCell>
                  <IconButton onClick={(event) => handleMenuClick(event, company.id)} sx={{ height: 32, width: 32 }}>
                    +
                  </IconButton>
                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl) && selectedCompanyId === company.id}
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
          <DialogTitle>{editMode ? "Edit Company" : "Add New Company"}</DialogTitle>
          <DialogContent sx={{ width: "400px" }}>
            <Stack spacing={2} pt={1}>
              <TextField
                label="Name"
                value={newCompany.name}
                onChange={(e) => setNewCompany({ ...newCompany, name: e.target.value })}
                fullWidth
              />
              <TextField
                label="Address"
                value={newCompany.address}
                onChange={(e) => setNewCompany({ ...newCompany, address: e.target.value })}
                fullWidth
              />
              <TextField
                label="Email"
                value={newCompany.email}
                onChange={(e) => setNewCompany({ ...newCompany, email: e.target.value })}
                fullWidth
              />
              <TextField
                label="Phone"
                value={newCompany.phone}
                onChange={(e) => setNewCompany({ ...newCompany, phone: e.target.value })}
                fullWidth
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={newCompany.isParent}
                    onChange={(e) => setNewCompany({ ...newCompany, isParent: e.target.checked, parentId: e.target.checked ? '' : newCompany.parentId })}
                  />
                }
                label="Is Parent"
              />
              {!newCompany.isParent && (
                <FormControl fullWidth>
                  <InputLabel>Parent Company</InputLabel>
                  <Select
                    value={newCompany.parentId}
                    onChange={(e) => setNewCompany({ ...newCompany, parentId: e.target.value })}
                  >
                    {companies.filter(company => company.isParent).map(parentCompany => (
                      <MenuItem key={parentCompany.id} value={parentCompany.id}>
                        {parentCompany.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              )}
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