import React from 'react';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Autocomplete,
} from '@mui/material';
import { z } from 'zod';

const CompanySchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Name is required'),
  isParentCompany: z.boolean(),
  parentCompanyId: z.string().optional(),
  isOrphan: z.boolean(),
});

interface Company {
  id: string;
  name: string;
  isParentCompany: boolean;
  parentCompanyId: string;
  isOrphan: boolean;
}

interface CompanyDialogProps {
  open: boolean;
  editMode: boolean;
  currentCompany: Company | null;
  companies: Company[];
  onClose: () => void;
  onSave: (company: Company) => void;
  setCurrentCompany: React.Dispatch<React.SetStateAction<Company | null>>;
}

export default function CompanyDialog({
  open,
  editMode,
  currentCompany,
  companies,
  onClose,
  onSave,
  setCurrentCompany,
}: CompanyDialogProps) {
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const handleSave = () => {
    if (currentCompany) {
      const isOrphan = !currentCompany.isParentCompany && !currentCompany.parentCompanyId;

      const result = CompanySchema.safeParse({ ...currentCompany, isOrphan });

      if (!result.success) {
        const fieldErrors: Record<string, string> = {};
        result.error.errors.forEach((error) => {
          if (error.path[0]) {
            fieldErrors[error.path[0] as string] = error.message;
          }
        });
        setErrors(fieldErrors);
        return;
      }

      // onSave(result.data);
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{editMode ? 'Edit Company' : 'Add Company'}</DialogTitle>
      <DialogContent sx={{ width: 400 }}>
        <Stack spacing={2} pt={1}>
          <TextField
            label="Name"
            value={currentCompany?.name || ''}
            onChange={(e) => {
              setCurrentCompany({ ...currentCompany!, name: e.target.value });
              setErrors((prev) => ({ ...prev, name: '' }));
            }}
            fullWidth
            error={!!errors.name}
            helperText={errors.name}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={currentCompany?.isParentCompany || false}
                onChange={(e) => setCurrentCompany({ ...currentCompany!, isParentCompany: e.target.checked, parentCompanyId: '' })}
              />
            }
            label="Is Parent Company"
          />
          {!currentCompany?.isParentCompany && (
            <Autocomplete
              options={companies.filter((company) => company.isParentCompany)}
              getOptionLabel={(option) => option.name}
              value={companies.find((company) => company.id === currentCompany?.parentCompanyId) || null}
              onChange={(event, newValue) => {
                setCurrentCompany({ ...currentCompany!, parentCompanyId: newValue?.id || '' });
                setErrors((prev) => ({ ...prev, parentCompanyId: '' }));
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Parent Company"
                  fullWidth
                  error={!!errors.parentCompanyId}
                  helperText={errors.parentCompanyId}
                />
              )}
            />
          )}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained">
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}