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

import { type ITicket, TicketType, AdminSubType, RDDProcessSubType } from 'src/types/ticket';

type Props = {
  open: boolean;
  onClose: VoidFunction;
  onEditCreate: (item: ITicket) => void;
  newId: number;
  newTicketNumber: string;
  currentTicket?: ITicket | null;
  readOnly?: boolean;
};

export default function TicketNewEditForm({
  open,
  onClose,
  onEditCreate,
  newId,
  newTicketNumber,
  currentTicket,
}: Props) {
  const methods = useForm<ITicket>({
    defaultValues: {
      id: newId,
      ticketNumber: '',
      subject: '',
      ticketType: '',
      details: '',
      issueDate: new Date().toISOString().split('T')[0],
      status: 'Submitted',
      comments: '',
    },
  });

  const {
    watch,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = methods;

  const selectedTicketType = watch('ticketType');

  useEffect(() => {
    if (currentTicket) {
      reset(currentTicket);
    } else {
      reset({
        id: newId,
        ticketNumber: newTicketNumber,
        subject: '',
        ticketType: '',
        details: '',
        issueDate: new Date().toISOString().split('T')[0],
        status: 'Submitted',
        comments: '',
      });
    }
  }, [currentTicket, newId, newTicketNumber, reset]);

  const onSubmit = (data: ITicket) => {
    console.log('Submitted Data:', data);
    onEditCreate(data);
    onClose();
  };

  return (
    <Dialog fullWidth maxWidth="md" open={open} onClose={onClose}>
      <Form methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle>{currentTicket ? currentTicket.ticketNumber : 'New Ticket'}</DialogTitle>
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
              mt={1}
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
                options={Object.values(TicketType)}
              />

              {selectedTicketType === TicketType.Admin && (
                <Field.Autocomplete
                  name="adminSubType"
                  label="Admin Sub-Type"
                  options={Object.values(AdminSubType)}
                />
              )}
              {selectedTicketType === TicketType.RDDProcess && (
                <Field.Autocomplete name="rddSubType" label="Units" options={[]} />
              )}
            </Box>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Details</Typography>
              <Field.Editor name="details" sx={{ color: 'text.secondary', textAlign: 'justify' }} />
            </Stack>
            {currentTicket?.comments?.trim() && (
              <Stack spacing={1.5}>
                <Typography variant="subtitle2">Comments</Typography>
                <Field.Text name="comments" label="Comments/Remarks" multiline rows={5} disabled />
              </Stack>
            )}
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
