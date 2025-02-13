import { useCallback } from 'react';
import { useForm } from 'react-hook-form';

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

import { type merchandiseListItem } from 'src/types/forms/formTenantMerchandise';

type Props = {
  open: boolean;
  onClose: VoidFunction;
  onEditCreate: (item: merchandiseListItem) => void;
  newId: number;
  currentItem?: merchandiseListItem;
};

export default function NewMerchandiseDialog({
  open,
  onClose,
  onEditCreate,
  newId,
  currentItem,
}: Props) {
  const methods = useForm({
    // resolver: yupResolver(snagItemSchema),
    // defaultValues,
  });

  const {
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = methods;

  const handleDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];

      const newFile = Object.assign(file, { preview: URL.createObjectURL(file) });

      if (file) {
        setValue('photoReference', newFile, { shouldValidate: true });
      }
    },
    [setValue]
  );

  const handleRemoveFile = useCallback(() => {
    // setValue('photoReference', null)
  }, []);

  return (
    <Form methods={methods}>
      <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose}>
        <DialogTitle>
          {' '}
          {currentItem ? 'Edit Merchandise Item' : 'Add New Merchandise Item'}
        </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={3}>
            <Field.Text
              name="merchandiseDescription"
              label="Merchandise Description"
              multiline
              rows={1}
            />
            <Field.Text name="merchandiseDetails" label="Merchandise Details" multiline rows={4} />
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Photo Reference</Typography>
              <Field.Upload
                name="photoReference"
                multiple
                maxSize={3145728}
                onDrop={handleDrop}
                onDelete={handleRemoveFile}
              />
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
      </Dialog>
    </Form>
  );
}
