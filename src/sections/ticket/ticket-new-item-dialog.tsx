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
import { Box } from '@mui/material';

// components
import { Form, Field } from 'src/components/hook-form';

import ITicket from 'src/types/ticket';

type Props = {
  open: boolean;
  onClose: VoidFunction;
  onEditCreate: (item: ITicket) => void;
  newId: number;
  currentItem?: ITicket;
};

export default function NewTicketDialog({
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
      <Dialog fullWidth maxWidth="md" open={open} onClose={onClose}>
        <DialogTitle> New Ticket </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={3}>
            <Box
              columnGap={2}
              rowGap={3}
              display="grid"
              gridTemplateColumns={{
                xs: 'repeat(1, 1fr)',
                md: 'repeat(1, 1fr)',
              }}
            >
              <Field.Text name="subject" label="Subject" />
            </Box>
            <Box
              columnGap={2}
              rowGap={3}
              display="grid"
              gridTemplateColumns={{
                xs: 'repeat(1, 1fr)',
                md: 'repeat(3, 1fr)',
              }}
            >
              <Field.Autocomplete
                name="ticketType"
                label="Ticket Type"
                options={['Admin', 'Technical', 'User/ Unit Setup']}
              />
              <Field.Autocomplete
                name="priority"
                label="Priority"
                options={['High', 'Medium', 'Low']}
              />
            </Box>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Details</Typography>
              <Field.Editor name="Notes" sx={{ color: 'text.secondary', textAlign: 'justify' }} />
            </Stack>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button color="inherit" variant="outlined" onClick={onClose}>
            Cancel
          </Button>
          <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
            Submit
          </LoadingButton>
        </DialogActions>
      </Dialog>
    </Form>
  );
}
