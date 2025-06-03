import { useCallback, useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';

// @mui
import LoadingButton from '@mui/lab/LoadingButton';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import { Typography } from '@mui/material';

// components
import { Form, Field } from 'src/components/hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { IMOM, MOMResolver } from 'src/types/forms/formKOM2';
import { toast } from 'sonner';
import { z } from "zod";
import { uuidv4 } from 'src/utils/uuidv4';

type Props = {
  open: boolean;
  onClose: VoidFunction;
  onEditCreate: (meeting: IMOM) => void;
};

export default function NewMeeting({ open, onClose, onEditCreate }: Props) {
  const defaultValues = useMemo(() => ({
    id: uuidv4(),
    subject: '',
    meetingDate: new Date().toISOString(),
    description: '',
  }), [open, onClose]);

  const methods = useForm({
    // resolver: yupResolver(NewTicketSchema),
    resolver: zodResolver(MOMResolver),
    defaultValues,
  });

  const {
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { isSubmitting },
  } = methods;

  const values = watch();

  const submit = handleSubmit((data) => {
    onEditCreate(data);
    reset();
    onClose();
  }, (err) => {
    toast.error("Missing fields.");
    console.log(err);
  })

  return (
    <Dialog fullWidth maxWidth="md" open={open} onClose={onClose}>
      <Form methods={methods} onSubmit={submit}>
        <DialogTitle>New Meeting</DialogTitle>

        <DialogContent dividers sx={{ pt: 1 }}>
          <Stack spacing={3}>
            <Box
              columnGap={2}
              rowGap={3}
              display="grid"
              gridTemplateColumns={{
                xs: 'repeat(1, 1fr)',
                md: 'repeat(2, 1fr)',
              }}
            >
              <Field.Text name="subject" label="Subject" />
              <Field.DatePicker name="meetingDate" label="Meeting Date" />
            </Box>
            <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
              Minutes of Meeting
            </Typography>
            <Field.Editor name="description" sx={{ color: 'text.secondary', textAlign: 'justify' }} />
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
      </Form>
    </Dialog>
  );
}
