import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

// mui
import {
  Box,
  Button,
  Stack,
  Dialog,
  Typography,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';

// components
import { Form, Field } from 'src/components/hook-form';

import { type ITicket } from 'src/types/ticket';

type Props = {
  open: boolean;
  onClose: VoidFunction;
  onEditCreate: (item: ITicket) => void;
  newId: number;
  currentTicket?: ITicket | null;
};

export default function TicketNewEditForm({
  open,
  onClose,
  onEditCreate,
  newId,
  currentTicket,
}: Props) {
  const methods = useForm<ITicket>({
    defaultValues: {
      id: newId,
      subject: '',
      ticketType: '',
      priority: '',
      details: '',
      issueDate: new Date().toISOString().split('T')[0],
      status: 'New',
    },
  });

  const {
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    if (currentTicket) {
      reset(currentTicket);
    } else {
      reset({
        id: newId,
        subject: '',
        ticketType: '',
        priority: '',
        details: '',
        issueDate: new Date().toISOString().split('T')[0],
        status: 'New',
      });
    }
  }, [currentTicket, newId, reset]);

  const onSubmit = (data: ITicket) => {
    console.log('Submitted Data:', data);
    onEditCreate(data);
    onClose();
  };

  return (
    <Dialog fullWidth maxWidth="md" open={open} onClose={onClose}>
      <Form methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle>{currentTicket ? 'Edit Ticket' : 'New Ticket'}</DialogTitle>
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
              <Field.Editor name="details" sx={{ color: 'text.secondary', textAlign: 'justify' }} />
            </Stack>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button color="inherit" variant="outlined" onClick={onClose}>
            Cancel
          </Button>
          <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
            {currentTicket ? 'Update' : 'Submit'}
          </LoadingButton>
        </DialogActions>
      </Form>
    </Dialog>
  );
}
