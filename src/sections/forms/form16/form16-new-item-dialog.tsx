// Types
import { useCallback } from 'react';
import { Controller, useForm } from 'react-hook-form';

import Stack from '@mui/material/Stack';
// mui
import Dialog from '@mui/material/Dialog';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';

// components
import { Form, Field } from 'src/components/hook-form';

import { Form16ItemSchema, Form16ItemType, type archFinalSnagItem } from 'src/types/forms/form16';
import { Input, MenuItem } from '@mui/material';
import { zodResolver } from '@hookform/resolvers/zod';
import { uuidv4 } from 'src/utils/uuidv4';
import { toast } from 'sonner';

type Props = {
  open: boolean;
  onClose: VoidFunction;
  onEditCreate: (item: Form16ItemType) => void;
  newId: number;
  currentItem?: Form16ItemType;
};

export default function NewItemDialog({ open, onClose, onEditCreate, newId, currentItem }: Props) {
  const methods = useForm<Form16ItemType>({
    resolver: zodResolver(Form16ItemSchema),
  });

  const {
    handleSubmit,
    setValue,
    reset,
    formState: { isSubmitting },
  } = methods;

  const onSumbit = handleSubmit((data) => {
    onEditCreate({
      ...data,
      id: uuidv4(),
    });
    onClose();
    reset();
  }, (err) => {
    console.log(err);
    toast.error("Missing field or file.");
  });

  return (
      <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose}>

    <Form methods={methods} onSubmit={onSumbit}>
        <DialogTitle> {currentItem ? 'Edit Snag Item' : 'Add New Snag Item'}</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={3}>
            <Field.Text name="itemDescription" label="Item Description" multiline rows={2} />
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
