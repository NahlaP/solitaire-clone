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

export default function TicketFormDetails({
  open,
  onClose,
  onEditCreate,
  newId,
  currentTicket,
}: Props) {
  const methods = useForm<ITicket & {
    priority: string;
  }>({
    defaultValues: {
      id: newId,
      ticketNumber: '',
      subject: '',
      ticketType: '',
      priority: '',
      details: '',
      issueDate: new Date().toISOString().split('T')[0],
      status: 'New',
      comments: '',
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
        ticketNumber: '',
        subject: '',
        ticketType: '',
        priority: '',
        details: '',
        issueDate: new Date().toISOString().split('T')[0],
        status: 'New',
        comments: '',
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
        <DialogTitle>{currentTicket ? currentTicket.ticketNumber : 'Ticket Details'}</DialogTitle>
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
              <Field.Text name="subject" label="Subject" disabled />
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
                disabled
              />
              <Field.Autocomplete
                name="priority"
                label="Priority"
                options={['High', 'Medium', 'Low']}
                disabled
              />
            </Box>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Details</Typography>
              <Field.Text name="details" multiline rows={5} disabled />
            </Stack>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Comments</Typography>
              <Field.Editor
                name="comments"
                sx={{ color: 'text.secondary', textAlign: 'justify' }}
              />
            </Stack>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button color="inherit" variant="outlined" onClick={onClose}>
            Cancel
          </Button>
          {currentTicket?.status !== 'Resolved' && (
            <LoadingButton
              variant="contained"
              loading={isSubmitting}
              onClick={() => {
                const values = methods.getValues();
                methods.setValue('status', 'Resolved');
                handleSubmit(onSubmit)();
              }}
            >
              Resolve
            </LoadingButton>
          )}
        </DialogActions>
      </Form>
    </Dialog>
  );
}
