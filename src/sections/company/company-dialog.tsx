import React, { useState, useEffect } from 'react';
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
import { LoadingButton } from '@mui/lab';
import { z } from 'zod';
import { toast } from 'sonner';
import { COMPANYAPI, extractCompanyData } from 'src/types/official/company';
import awsAxios from 'src/utils/aws-axios';

const CompanySchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Name is required'),
  isParentCompany: z.boolean(),
  parentCompanyId: z.string().optional(),
  isOrphan: z.boolean(),
});

export interface Company {
  id: string;
  name: string;
  isParentCompany: boolean;
  parentCompanyId: string;
  isOrphan: boolean;
}

interface CompanyDialogProps {
  open: boolean;
  editMode: boolean;
  currentCompany: string | null;
  companies: Company[];
  onClose: () => void;
  onSave: (company: Company) => void;
}

export default function CompanyDialog({
  open,
  editMode,
  currentCompany,
  companies,
  onClose,
  onSave,
}: CompanyDialogProps) {
  const [innerForm, setInnerForm] = useState<Partial<Company>>({
    id: '',
    name: '',
    isParentCompany: false,
    parentCompanyId: '',
    isOrphan: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  // Initialize innerForm when the dialog opens
  useEffect(() => {
    if (currentCompany && editMode) {
      // fetch data to insert into innerForm
      const fetchCompany = async () => {
        try {
          const { data } = await awsAxios.get(
            `${COMPANYAPI}/${encodeURIComponent(currentCompany)}`
          );
          if ('error' in data) {
            toast.error('Failed to fetch company data');
            onClose();
            return;
          }

          if (data) {
            const extractedData = extractCompanyData(data.GSI1SK);
            setInnerForm({
              id: data.PK,
              name: extractedData.name,
              isParentCompany: data.isParentCompany,
              parentCompanyId: data.parentCompanyId || '',
              isOrphan: data.isOrphan,
            });
          }
        } catch (error) {
          toast.error('Failed to fetch company data');
          onClose();
        }
      };

      fetchCompany();
    } else {
      setInnerForm({
        id: '',
        name: '',
        isParentCompany: false,
        parentCompanyId: '',
        isOrphan: false,
      });
    }
    setErrors({});
  }, [currentCompany, open]);

  const handleSave = async () => {
    // A company is orphan if it's not a parent company AND has no parent company selected
    const isOrphan =
      !innerForm.isParentCompany &&
      (!innerForm.parentCompanyId || innerForm.parentCompanyId === '');

    // Validate the form data
    const result = CompanySchema.safeParse({
      ...innerForm,
      isOrphan,
      // Ensure parentCompanyId is empty string if not provided
      parentCompanyId: innerForm.parentCompanyId || '',
    });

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

    try {
      setLoading(true);

      // handle save
      if (result.success && !editMode) {
        const { data } = await awsAxios.post(COMPANYAPI, {
          companyName: innerForm.name,
          isParentCompany: innerForm.isParentCompany,
          parentCompanyId: innerForm.parentCompanyId || '',
          // TODO - ADD user id
          userId: '',
        });

        if ('error' in data) {
          throw new Error(data.error);
        } else {
          toast.success('Company created successfully');
          onSave({
            id: data.companyId,
            name: innerForm.name!,
            isParentCompany: innerForm.isParentCompany!,
            parentCompanyId: innerForm.parentCompanyId || '',
            isOrphan: isOrphan,
          });
        }
      }

      // handle edit
      if (result.success && editMode) {
        const { data } = await awsAxios.put(`${COMPANYAPI}/${encodeURIComponent(innerForm.id!)}`, {
          companyName: innerForm.name,
          isParentCompany: innerForm.isParentCompany,
          parentCompanyId: innerForm.parentCompanyId || '',
          // TODO - ADD user id
          userId: '',
        });

        if ('error' in data) {
          throw new Error(data.error);
        } else {
          toast.success('Company updated successfully');
          onSave({
            id: innerForm.id!,
            name: innerForm.name!,
            isParentCompany: innerForm.isParentCompany!,
            parentCompanyId: innerForm.parentCompanyId || '',
            isOrphan: isOrphan,
          });
        }
      }
    } catch (error) {
      toast.error('Failed to save company');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{editMode ? 'Edit Company' : 'Add Company'}</DialogTitle>
      <DialogContent sx={{ width: 400 }}>
        <Stack spacing={2} pt={1}>
          <TextField
            label="Name"
            value={innerForm.name || ''}
            onChange={(e) => {
              setInnerForm({ ...innerForm, name: e.target.value });
              setErrors((prev) => ({ ...prev, name: '' }));
            }}
            fullWidth
            error={!!errors.name}
            helperText={errors.name}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={innerForm.isParentCompany || false}
                onChange={(e) =>
                  setInnerForm({
                    ...innerForm,
                    isParentCompany: e.target.checked,
                    parentCompanyId: '', // Clear parentCompanyId if it's a parent company
                    // Update isOrphan - if it's a parent company, it's not an orphan
                    isOrphan: !e.target.checked && !innerForm.parentCompanyId,
                  })
                }
              />
            }
            label="Is Parent Company"
          />
          {!innerForm.isParentCompany && (
            <Autocomplete
              options={companies.filter((company) => company.isParentCompany)}
              getOptionLabel={(option) => option.name}
              value={companies.find((company) => company.id === innerForm.parentCompanyId) || null}
              onChange={(event, newValue) => {
                const newParentCompanyId = newValue?.id || '';
                setInnerForm({
                  ...innerForm,
                  parentCompanyId: newParentCompanyId,
                  // Update isOrphan based on whether a parent company is selected
                  isOrphan: !innerForm.isParentCompany && !newParentCompanyId,
                });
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
        <LoadingButton
          onClick={handleSave}
          variant="contained"
          color="primary"
          loading={loading} // Show loading spinner
        >
          Save
        </LoadingButton>
      </DialogActions>
    </Dialog>
  );
}
