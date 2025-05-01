import React, { useEffect, useState } from 'react';
import { Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Button, Select, MenuItem, FormControl, InputLabel, Typography, Box } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { z } from 'zod';
import { toast } from 'sonner';
import awsAxios from 'src/utils/aws-axios';
import { IUnit, UNITAPI } from 'src/types/official/unit';
import { useUserStore } from 'src/store/useUserStore';
import { getUserDetails } from './unit-functions';
import { useAuthContext } from 'src/auth/hooks';

interface Unit {
  id: string;
  unitNumber: string;
  floor: string;
  zone: string;
  area: number;
  designerId?: string;
  mepId?: string;
  deliveryId?: string;
}

interface UnitDialogProps {
  open: boolean;
  editMode: boolean;
  currentUnit: string | null;
  onClose: () => void;
  onSave: (unit: Unit) => void;
}

const unitSchema = z.object({
  unitNumber: z.string().min(1, 'Unit Number is required'),
  floor: z.string().min(1, 'Floor is required'),
  zone: z.string().min(1, 'Zone is required'),
  area: z.number().positive('Area must be a positive number'),
  designerId: z.string().optional(),
  mepId: z.string().optional(),
  deliveryId: z.string().optional(),
});

export default function UnitDialog({ open, editMode, currentUnit, onClose, onSave }: UnitDialogProps) {
  const [localUnit, setLocalUnit] = useState<Partial<Unit>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSaving, setIsSaving] = useState(false);
  const { user } = useUserStore();
  const { user:sessionUser } = useAuthContext();

  useEffect(() => {
    setErrors({});
    if (!currentUnit) setLocalUnit({});
  }, [currentUnit]);

  useEffect(() => {
    if (!open) setLocalUnit({});
  }, [open]);

  useEffect(() => {
    const fetchUnitDetails = async () => {
      if (currentUnit) {
        try {
          const { data } = await awsAxios.get(`${UNITAPI}/${encodeURIComponent(currentUnit)}`);
          const unitData = data[0] as IUnit;

          setLocalUnit({
            id: unitData.PK,
            unitNumber: unitData.unitNumber,
            floor: unitData.floor,
            zone: unitData.zone,
            area: unitData.area,
          });
        } catch (error) {
          console.error('Error fetching unit details', error);
          toast.error('Error fetching unit details');
        }
      }
    };

    if (editMode) {
      fetchUnitDetails();
    }
  }, [editMode, currentUnit, open]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const result = unitSchema.safeParse(localUnit);

      if (!result.success) {
        const fieldErrors: Record<string, string> = {};
        result.error.errors.forEach((error) => {
          if (error.path[0]) {
            fieldErrors[error.path[0] as string] = error.message;
          }
        });
        setErrors(fieldErrors);
        setIsSaving(false);
        return;
      }

      // check user data to put in the request
      let userFields:Record<string, string> = {};

      // FETCH USERS Credentials if a designer is selected
      if (localUnit.designerId) {

        const designerData = await getUserDetails(localUnit.designerId);

        userFields = {
          ...userFields,
          designerFirstName: designerData.firstName,
          designerLastName: designerData.lastName,
          designerEmail: designerData.email,
          designerInitials: designerData.initials,
          designerContact: designerData.contact,
        }

      }

      // FETCH USERS Credentials if a mep is selected
      if (localUnit.mepId) {
        const mepData = await getUserDetails(localUnit.mepId);
        userFields = {
          ...userFields,
          mepFirstName: mepData.firstName,
          mepLastName: mepData.lastName,
          mepEmail: mepData.email,
          mepInitials: mepData.initials,
          mepContact: mepData.contact,
        }
      }
      
      // FETCH USERS Credentials if a delivery is selected
      if (localUnit.deliveryId) {
        const deliveryData = await getUserDetails(localUnit.deliveryId);
        userFields = {
          ...userFields,
          deliveryFirstName: deliveryData.firstName,
          deliveryLastName: deliveryData.lastName,
          deliveryEmail: deliveryData.email,
          deliveryInitials: deliveryData.initials,
          deliveryContact: deliveryData.contact,
        }
      }

      if (result.success && !editMode) {

        const { data } = await awsAxios.post(UNITAPI, {
          ...result.data,
          ...userFields,
          categoryId: "CATEGORY#1744732096974-m3uq5za3",
          subCategoryId: "CATEGORY#1744732208453-u4i0xfz1",
          categoryName: "Retail",
          subCategoryName: "F&B",
          userId: sessionUser?.userId,
        });


        if ("error" in data) {
          toast.error(data.error);
        } else {
          toast.success('Unit created successfully');
          onSave({
            id: data.PK,
            unitNumber: result.data.unitNumber,
            floor: result.data.floor,
            zone: result.data.zone,
            area: result.data.area,
          });
        }
      }

      if (result.success && editMode) {
        const { data } = await awsAxios.put(`${UNITAPI}/${encodeURIComponent(currentUnit || "")}`, {
          ...result.data,
          ...userFields,
        });

        if ("error" in data) {
          toast.error(data.error);
        } else {
          toast.success('Unit updated successfully');
          onSave({
            id: data.PK,
            unitNumber: result.data.unitNumber,
            floor: result.data.floor,
            zone: result.data.zone,
            area: result.data.area,
          });
        }
      }
    } catch (error) {
      toast.error('Error saving unit');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{editMode ? 'Edit Unit' : 'Add Unit'}</DialogTitle>
      <DialogContent sx={{ width: 600 }}>
        <Stack spacing={2} pt={1}>
          <Box
            columnGap={2}
            rowGap={3}
            display="grid"
            gridTemplateColumns={{
              xs: 'repeat(1, 1fr)', // Single column for small screens
              md: 'repeat(2, 1fr)', // Two columns for medium and larger screens
            }}
          >
            <TextField
              label="Unit Number"
              value={localUnit?.unitNumber || ''}
              onChange={(e) => setLocalUnit({ ...localUnit!, unitNumber: e.target.value })}
              fullWidth
              error={!!errors.unitNumber}
              helperText={errors.unitNumber}
            />
            <TextField
              label="Floor"
              value={localUnit?.floor || ''}
              onChange={(e) => setLocalUnit({ ...localUnit!, floor: e.target.value })}
              fullWidth
              error={!!errors.floor}
              helperText={errors.floor}
            />
            <TextField
              label="Zone"
              value={localUnit?.zone || ''}
              onChange={(e) => setLocalUnit({ ...localUnit!, zone: e.target.value })}
              fullWidth
              error={!!errors.zone}
              helperText={errors.zone}
            />
            <TextField
              label="Area"
              type="number"
              value={localUnit?.area || ''}
              onChange={(e) => setLocalUnit({ ...localUnit!, area: parseFloat(e.target.value) })}
              fullWidth
              error={!!errors.area}
              helperText={errors.area}
            />
          </Box>
          <Typography variant="subtitle1">
            Assign Users Section:
          </Typography>
          <FormControl>
            <InputLabel id="designer-label">Designer</InputLabel>
            <Select
              label="Designer"
              fullWidth
              value={localUnit?.designerId || ''}
              onChange={(e) => setLocalUnit({ ...localUnit!, designerId: e.target.value })}
            >
              {user.filter(item => item.role === "DESIGNER").map((user) => (
                <MenuItem key={user.id} value={user.id}>
                  {user.firstName} {user.lastName}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl>
            <InputLabel id="mep-label">MEP</InputLabel>
            <Select
              label="MEP"
              fullWidth
              value={localUnit?.mepId || ''}
              onChange={(e) => setLocalUnit({ ...localUnit!, mepId: e.target.value })}
            >
              {user.filter(item => item.role === "MEP").map((user) => (
                <MenuItem key={user.id} value={user.id}>
                  {user.firstName} {user.lastName}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl>
            <InputLabel id="delivery-label">Delivery</InputLabel>
            <Select
              label="Delivery"
              fullWidth
              value={localUnit?.deliveryId || ''}
              onChange={(e) => setLocalUnit({ ...localUnit!, deliveryId: e.target.value })}
            >
              {user.filter(item => item.role === "DELIVERY").map((user) => (
                <MenuItem key={user.id} value={user.id}>
                  {user.firstName} {user.lastName}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <Typography variant="caption" color="textSecondary">
            Note: Assigning users is optional. You can assign them later.
          </Typography>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <LoadingButton
          onClick={handleSave}
          variant="contained"
          loading={isSaving}
          color="primary"
        >
          Save
        </LoadingButton>
      </DialogActions>
    </Dialog>
  );
}