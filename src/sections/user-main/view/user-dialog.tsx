import React, { useEffect, useState } from 'react';
import { Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Button, FormControl, InputLabel, Select, MenuItem, Typography } from '@mui/material';
import { LoadingButton } from '@mui/lab'; // Import LoadingButton
import { z } from 'zod';
import { User as UserList } from './user-list';
import { toast } from 'sonner';
import awsAxios from 'src/utils/aws-axios';
import { USERAPI } from 'src/types/official/user';

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  contact: string;
  address: string;
  initials: string;
  role: "SMT" | "CAR" | "LEAD" | "DELIVERY" | "DESIGNER" | "TAR" | "LEASING";
  createdBy?: string; // Optional field
}

interface UserDialogProps {
  open: boolean;
  editMode: boolean;
  currentUser: string | null;
  onClose: () => void;
  onSave: (user: UserList) => void;
}

// Define the validation schema using zod
const userSchema = z.object({
  firstName: z.string().min(1, 'First Name is required'),
  lastName: z.string().min(1, 'Last Name is required'),
  email: z.string().email('Invalid email address'),
  contact: z.string().min(1, 'Contact is required'),
  address: z.string().min(1, 'Address is required'),
  initials: z.string().min(1, 'Initials are required'),
  role: z.enum(["SMT", "CAR", "LEAD", "DELIVERY", "DESIGNER", "TAR", "LEASING", "USER"]).refine((value) => !!value, {
    message: 'Invalid role',
  }),
});

export default function UserDialog({ open, editMode, currentUser, onClose, onSave }: UserDialogProps) {
  const [localUser, setLocalUser] = useState<Partial<User>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSaving, setIsSaving] = useState(false); // Add loading state

  useEffect(() => {
    setErrors({});
  }, [currentUser]);

  // HANDLE AUTO Initials
  useEffect(() => {
    if (localUser.firstName && localUser.lastName) {
      const firstInitial = localUser.firstName.charAt(0).toUpperCase();
      const lastInitial = localUser.lastName.charAt(0).toUpperCase();
      setLocalUser((prev) => ({ ...prev, initials: `${firstInitial}${lastInitial}` }));
    }
  }, [localUser.firstName, localUser.lastName]);

  const handleSave = async () => {
    setIsSaving(true); // Set loading state to true
    try {
      if (localUser) {
        const result = userSchema.safeParse(localUser);

        if (!result.success) {
          const fieldErrors: Record<string, string> = {};
          result.error.errors.forEach((error) => {
            if (error.path[0]) {
              fieldErrors[error.path[0] as string] = error.message;
            }
          });
          setErrors(fieldErrors);
          setIsSaving(false); // Reset loading state
          return;
        }

        // handle create
        if (result.success && !editMode) {
          const { data } = await awsAxios.post(USERAPI, {
            firstName: localUser.firstName,
            lastName: localUser.lastName,
            email: localUser.email,
            contact: localUser.contact,
            address: localUser.address,
            initials: localUser.initials,
            role: localUser.role,
            createdBy: "",
          });

          if ("error" in data) {
            toast.error(data.error);
          } else {
            toast.success('User created successfully');
            onSave({
              id: data.PK,
              firstName: localUser.firstName || '',
              lastName: localUser.lastName || '',
              email: localUser.email || '',
              role: localUser.role as User['role']
            });
          }
        }
      }
    } catch (error) {
      toast.error('Error saving user');
      console.error('Error saving user:', error);
    } finally {
      setIsSaving(false); // Reset loading state
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{editMode ? 'Edit User' : 'Add User'}</DialogTitle>
      <DialogContent sx={{ width: 600 }}>
        <Stack spacing={2} pt={1}>
          <Stack direction="row" spacing={2}>
            <TextField
              label="First Name"
              value={localUser?.firstName || ''}
              onChange={(e) => setLocalUser({ ...localUser!, firstName: e.target.value })}
              fullWidth
              error={!!errors.firstName}
              helperText={errors.firstName}
            />
            <TextField
              label="Last Name"
              value={localUser?.lastName || ''}
              onChange={(e) => setLocalUser({ ...localUser!, lastName: e.target.value })}
              fullWidth
              error={!!errors.lastName}
              helperText={errors.lastName}
            />
          </Stack>
          <TextField
            label="Email"
            value={localUser?.email || ''}
            onChange={(e) => setLocalUser({ ...localUser!, email: e.target.value })}
            fullWidth
            error={!!errors.email}
            helperText={errors.email}
          />
          <TextField
            label="Contact"
            value={localUser?.contact || ''}
            onChange={(e) => setLocalUser({ ...localUser!, contact: e.target.value })}
            fullWidth
            error={!!errors.contact}
            helperText={errors.contact}
          />
          <TextField
            label="Address"
            value={localUser?.address || ''}
            onChange={(e) => setLocalUser({ ...localUser!, address: e.target.value })}
            fullWidth
            error={!!errors.address}
            helperText={errors.address}
          />
          <TextField
            label="Initials"
            value={localUser?.initials || ''}
            onChange={(e) => setLocalUser({ ...localUser!, initials: e.target.value })}
            fullWidth
            error={!!errors.initials}
            helperText={errors.initials}
          />
          <FormControl fullWidth error={!!errors.role}>
            <InputLabel>Role</InputLabel>
            <Select
              value={localUser?.role || ''}
              onChange={(e) => setLocalUser({ ...localUser!, role: e.target.value as User['role'] })}
            >
              <MenuItem value="SMT">SMT</MenuItem>
              <MenuItem value="CAR">CAR</MenuItem>
              <MenuItem value="LEAD">LEAD</MenuItem>
              <MenuItem value="DELIVERY">DELIVERY</MenuItem>
              <MenuItem value="DESIGNER">DESIGNER</MenuItem>
              <MenuItem value="TAR">TAR</MenuItem>
              <MenuItem value="LEASING">LEASING</MenuItem>
              <MenuItem value="USER">USER</MenuItem>
            </Select>
            <Typography variant="caption" color="error">
              {errors.role}
            </Typography>
          </FormControl>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <LoadingButton
          onClick={handleSave}
          variant="contained"
          loading={isSaving} // Use loading prop
          color='primary'
        >
          Save
        </LoadingButton>
      </DialogActions>
    </Dialog>
  );
}