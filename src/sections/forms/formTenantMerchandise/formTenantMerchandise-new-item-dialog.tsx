import { useCallback } from 'react';
import { Controller, useForm } from 'react-hook-form';

// mui
import Stack from '@mui/material/Stack';
import Dialog from '@mui/material/Dialog';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';

// components
import { Form, Field } from 'src/components/hook-form';

import { TenantMerchandiseItem, TenantMerchandiseItemSchema, type merchandiseListItem } from 'src/types/forms/formTenantMerchandise';
import { zodResolver } from '@hookform/resolvers/zod';
import { uuidv4 } from 'src/utils/uuidv4';
import { toast } from 'sonner';
import { Input, MenuItem } from '@mui/material';

type Props = {
  open: boolean;
  onClose: VoidFunction;
  onEditCreate: (item: TenantMerchandiseItem) => void;
  newId: number;
  currentItem?: TenantMerchandiseItem;
};

export default function NewMerchandiseDialog({
  open,
  onClose,
  onEditCreate,
  newId,
  currentItem,
}: Props) {
  const methods = useForm<TenantMerchandiseItem>({
    resolver: zodResolver(TenantMerchandiseItemSchema)
  });

  const {
    handleSubmit,
    setValue,
    reset,
    formState: { isSubmitting },
  } = methods;

  const onSubmit = handleSubmit((data) => {
    onEditCreate({
      ...data,
      id: uuidv4()
    });
    reset();
    onClose();
  }, ()  => {
    console.log("Missing field or file.");
    toast.error("Missing field or file.");
  })


  return (
      <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose}>
    <Form methods={methods} onSubmit={onSubmit}>
        <DialogTitle>
          {' '}
          {currentItem ? 'Edit Merchandise Item' : 'Add New Merchandise Item'}
        </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={3}>
            <Field.Text
              name="merchandiseName"
              label="Merchandise Name"
              multiline
              rows={1}
            />
            <Field.Text name="merchandiseDescription" label="Merchandise Details" multiline rows={4} />
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Photo Reference</Typography>
              <Controller
                  name="fileReference"
                  control={methods.control}
                  render={({ field }) => (
                    <Input
                      type="file"
                      fullWidth
                      sx={{ mb: 3 }}
                      inputProps={{ accept: "*" }}
                      onChange={e => {
                        const input = e.target as HTMLInputElement;
                        const file = input.files?.[0] || null;
                        field.onChange(file);
                      }}
                    />
                  )}
                />
                {/* <Field.Autocomplete name="status" options={['NEW', 'APPROVED']} /> */}
                <Field.Select
                  name="status"
                  label="Status"
                >
                  <MenuItem value="NEW">New</MenuItem>
                  <MenuItem value="APPROVED">Approved</MenuItem>
                  <MenuItem value="REJECTED">Rejected</MenuItem>
                </Field.Select>
              {/* <Field.Autocomplete name="status" options={['OPEN', 'CLOSED']} /> */}
            </Stack>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button color="inherit" variant="outlined" onClick={onClose}>
            Cancel
          </Button>
          <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
            {currentItem ? 'Save' : 'Add'}
          </LoadingButton>
        </DialogActions>
        </Form>
      </Dialog>
  );
}
