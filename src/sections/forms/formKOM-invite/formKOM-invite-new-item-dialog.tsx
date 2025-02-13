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

import { type materialListItem } from 'src/types/forms/formMaterialSample';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { em } from '@fullcalendar/core/internal-common';
import { MenuItem } from '@mui/material';
import { IInviteModel } from 'src/types/forms/types';

type Props = {
  open: boolean;
  onClose: VoidFunction;
  onEditCreate: (item: materialListItem) => void;
  newId: number;
  currentItem?: materialListItem;
  edit?: boolean;
  setInviteList: React.Dispatch<React.SetStateAction<IInviteModel[]>>; 
};

const InviteForm =  z.object({
  email: z.string().email().min(1),
  title: z.string().min(1),
  date: z.union([z.string(), z.date()]).refine((val) => !Number.isNaN(new Date(val).getTime()), {
    message: "Invalid date",
  }),
  status: z.string().min(1),
  meetingDetails: z.string().min(1),
});

export default function FormKOMInviteDialog({
  open,
  onClose,
  onEditCreate,
  newId,
  currentItem,
  edit,
  setInviteList
}: Props) {

  const methods = useForm<z.infer<typeof InviteForm>>({
    resolver: zodResolver(InviteForm),
    defaultValues: {
      email: "",
      title: "",
      date: new Date(),
      status: "Pending",
      meetingDetails: ""
    }, 
  });

  const {
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = methods;

  

  const submit = handleSubmit((values: z.infer<typeof InviteForm>) => {
    try {
      setInviteList((prev) => [
        ...prev,
        {
          id: Math.random(),
          ...values,
          date: new Date(values.date),
        }
      ]);

      onClose();
    } catch (err) {
      console.error(err);
    } 
  })

  return (
    <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose}>
        <DialogTitle>Initiate Meeting</DialogTitle>
        <Form methods={methods} onSubmit={submit}>
        <DialogContent dividers>
          <Stack spacing={3}>
            <Field.Text
              name="email"
              label="E-mail"
              multiline
              rows={1}
            />

            <Field.Text name="title" label="Title" />
            <Field.Text name="meetingDetails" label="Meeting details" multiline rows={4} />
            <Stack direction="row" spacing={2}>
              <Field.DatePicker name="date" label="Meeting Date" />
              <Field.Select name="status" label="Status">
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Confirmed">Confirmed</MenuItem>
                <MenuItem value="Cancelled">Cancelled</MenuItem>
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
