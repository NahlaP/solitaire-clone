import { useCallback, useState, useEffect } from 'react';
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
import { Box } from '@mui/material';

// components
import { Form, Field } from 'src/components/hook-form';

type Props = {
  open: boolean;
  onClose: VoidFunction;
};

export default function EditNotesDialog({ open, onClose }: Props) {
  const [selectedType, setSelectedType] = useState('');
  const methods = useForm({
    defaultValues: {
      Notes: 'Lorem Ipsum Dolor',
    },
  });

  const {
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    setValue('Notes', 'Lorem Ipsum Dolor');
  }, [setValue]);

  return (
    <Form methods={methods}>
      <Dialog fullWidth maxWidth="md" open={open} onClose={onClose}>
        <DialogTitle> Note </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={3}>
            <Stack spacing={1.5}>
              <Field.Editor name="Notes" sx={{ color: 'text.secondary', textAlign: 'justify' }} />
            </Stack>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button color="inherit" variant="outlined" onClick={onClose}>
            Cancel
          </Button>
          <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
            Save
          </LoadingButton>
        </DialogActions>
      </Dialog>
    </Form>
  );
}
