import { useCallback } from 'react';
import { useForm, Controller } from 'react-hook-form';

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

import { materialListItemSchema, MaterialSampleFormSchemaType, type materialListItem } from 'src/types/forms/formMaterialSample';
import { Input, MenuItem } from '@mui/material';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { uuidv4 } from 'src/utils/uuidv4';

type Props = {
  open: boolean;
  onClose: VoidFunction;
  onEditCreate: (item: materialListItem) => void;
  newId: number;
  currentItem?: materialListItem;
};

export default function NewMaterialDialog({
  open,
  onClose,
  onEditCreate,
  newId,
  currentItem,
}: Props) {
  const methods = useForm<materialListItem>({
    resolver: zodResolver(materialListItemSchema),
    defaultValues: undefined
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
      uploadDate: new Date().toISOString(),
    });
    reset();
  }, (err) => {
    console.log(err);
    toast.error("Missing field or file.");
  })

  return (
      <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose}>
        <Form methods={methods} onSubmit={onSumbit}>
        <DialogTitle> {currentItem ? 'Edit Material Item' : 'Add New Material Item'}</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={3} pt={1}>
            <Field.Text
              name="materialName"
              label="Material Name"
              multiline
              rows={1}
            />
            <Field.Text name="itemDescription" label="Description" multiline rows={4} />
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Photo Reference</Typography>
              <Controller
                name="photoReference"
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
              <Field.Select
                name="status"
                label="Status"
              >
                <MenuItem value="OPEN">OPEN</MenuItem>
                <MenuItem value="CLOSED">CLOSED</MenuItem>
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
