"use client";

import React, { useState } from 'react';
import { Box, Button, Card, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Menu, MenuItem, Stack, Table, TableBody, TableCell, TableHead, TableRow, TextField, Checkbox, FormControlLabel, Select, InputLabel, FormControl } from '@mui/material';
import { DashboardContent } from 'src/layouts/dashboard';

interface Category {
  id: string;
  name: string;
  isParent: boolean;
  parentId: string;
}

const initialCategories: Category[] = [
  { id: '1', name: 'Category A', isParent: true, parentId: '' },
  { id: '2', name: 'Category B', isParent: false, parentId: '1' }
];

export default function CategoryList() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [newCategory, setNewCategory] = useState<Category>({ id: '', name: '', isParent: false, parentId: '' });
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  const handleClickOpen = () => {
    setEditMode(false);
    setNewCategory({ id: '', name: '', isParent: false, parentId: '' });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSave = () => {
    if (editMode) {
      setCategories(categories.map(category => category.id === newCategory.id ? newCategory : category));
    } else {
      setCategories([...categories, { ...newCategory, id: (categories.length + 1).toString() }]);
    }
    setOpen(false);
  };

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>, categoryId: string) => {
    setAnchorEl(event.currentTarget);
    setSelectedCategoryId(categoryId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedCategoryId(null);
  };

  const handleDelete = () => {
    setCategories(categories.filter(category => category.id !== selectedCategoryId));
    handleMenuClose();
  };

  const handleEdit = () => {
    const categoryToEdit = categories.find(category => category.id === selectedCategoryId);
    if (categoryToEdit) {
      setNewCategory(categoryToEdit);
      setEditMode(true);
      setOpen(true);
    }
    handleMenuClose();
  };

  return (
    <DashboardContent>
      <Box display="flex" justifyContent="flex-end">
        <Button color='primary' variant="contained" onClick={handleClickOpen} sx={{ mb: 3 }}>Add Category</Button>
      </Box>
      <Card sx={{ p: 0 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Is Parent</TableCell>
              <TableCell>Parent Category</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {categories.map(category => (
              <TableRow key={category.id}>
                <TableCell>{category.name}</TableCell>
                <TableCell>{category.isParent ? 'Yes' : 'No'}</TableCell>
                <TableCell>{category.isParent ? '' : categories.find(c => c.id === category.parentId)?.name}</TableCell>
                <TableCell width={100}>
                  <IconButton onClick={(event) => handleMenuClick(event, category.id)} sx={{ height: 32, width: 32 }}>
                    ...
                  </IconButton>
                  <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl) && selectedCategoryId === category.id}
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
          <DialogTitle>{editMode ? "Edit Category" : "Add New Category"}</DialogTitle>
          <DialogContent sx={{ width: "400px" }}>
            <Stack spacing={2} pt={1}>
              <TextField
                label="Name"
                value={newCategory.name}
                onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                fullWidth
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={newCategory.isParent}
                    onChange={(e) => setNewCategory({ ...newCategory, isParent: e.target.checked, parentId: e.target.checked ? '' : newCategory.parentId })}
                  />
                }
                label="Is Parent"
              />
              {!newCategory.isParent && (
                <FormControl fullWidth>
                  <InputLabel sx={{background: "#fff"}}>Parent Category</InputLabel>
                  <Select
                    value={newCategory.parentId}
                    onChange={(e) => setNewCategory({ ...newCategory, parentId: e.target.value })}
                  >
                    {categories.filter(category => category.isParent).map(parentCategory => (
                      <MenuItem key={parentCategory.id} value={parentCategory.id}>
                        {parentCategory.name}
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