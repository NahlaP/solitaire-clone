import { useEffect, useState } from 'react';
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

import { type ITicket, TicketType, AdminSubType, RDDProcessSubType, ITicketForm, ITicketInput, ITicketMain } from 'src/types/ticket';
import { IRoles } from 'src/types/official/user';
import { useAuthContext } from 'src/auth/hooks';
import awsAxios from 'src/utils/aws-axios';
import { toast } from 'sonner';

type Props = {
  open: boolean;
  onClose: VoidFunction;
  onEditCreate: (item: ITicket) => void;
  newId: number;
  newTicketNumber: string;
  currentTicket?: string | null;
  readOnly?: boolean;
  currentUserRole: IRoles;
};

export default function TicketNewEditForm({
  open,
  onClose,
  onEditCreate,
  newId,
  newTicketNumber,
  currentTicket,
  readOnly = false,
  currentUserRole
}: Props) {
  const { user } = useAuthContext();
  const methods = useForm<ITicketInput>({
    defaultValues: {
      subject: '',
      description: '',
      category: '',
      subCategory: '',
    },
  });
  const [comment, setComment] = useState<string | null>(null);
  const [isClosed, setIsClosed] = useState(false);

  const {
    watch,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = methods;

  // const selectedTicketType = watch('ticketType');
  const isSMT = currentUserRole === 'SMT';

  const getAllowedTicketTypes = (role: IRoles) => {
    const rddRoles: IRoles[] = ['LEAD', 'DELIVERY', 'DESIGNER'];
    const requestorRoles: IRoles[] = ['CAR', 'TAR', 'LEASING'];
  
    if (rddRoles.includes(role)) {
      return [TicketType.Admin, TicketType.Technical];
    }
  
    if (requestorRoles.includes(role)) {
      return [TicketType.RDDProcess, TicketType.Technical];
    }
  
    return []; 
  };

  const subTickets = [
    "Technical",
    "Admin",
    "RDD Process"
  ]

  useEffect(() => {
    if (currentTicket) {
      // fetch ticket information
      awsAxios(`/tickets/${encodeURIComponent(currentTicket)}`)
        .then((response) => {
          const ticketData = response.data as ITicketMain;

          if ("error" in ticketData) { 
            throw null;
          } else {

            reset({
              subject: ticketData.subject,
              description: ticketData.description,
              category: ticketData.category,
              subCategory: ticketData.subCategory,
            });

            setIsClosed(ticketData.status === 'Closed');

            setComment(ticketData.resolution || null);

          }

        })
        .catch((error) => {
          toast.error('Error fetching ticket data');
        })
    } else {
      setComment(null);
      reset({
        subject: "",
        description: "",
        category: "",
        subCategory: "",
      });
    }
  }, [currentTicket, newId, newTicketNumber, reset, open]);

  const onSubmit = (data: any) => {
    if (readOnly) return;
    console.log('Submitted Data:', data);
    onEditCreate(data);
    onClose();
  };

  return (
    <Dialog fullWidth maxWidth="md" open={open} onClose={onClose}>
      <Form methods={methods} onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle>{currentTicket ? currentTicket : 'New Ticket'}</DialogTitle>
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
              <Field.Text name="subject" label="Subject" disabled={readOnly || isSMT} />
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
              {/* <Field.Autocomplete
                name="ticketType"
                label="Ticket Type"
                options={getAllowedTicketTypes(currentUserRole)}
                disabled={readOnly}
              /> */}
              <Field.Select
                name="category"
                label="Ticket Type"
                disabled={readOnly || isSMT}
              >
                {subTickets.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </Field.Select>

              {/* {selectedTicketType === TicketType.Admin && (
                <Field.Autocomplete
                  name="adminSubType"
                  label="Admin Sub-Type"
                  options={Object.values(AdminSubType)}
                  disabled={readOnly || isSMT}
                />
              )}
              {selectedTicketType === TicketType.RDDProcess && (
                <Field.Autocomplete name="rddSubType" label="Units" options={[]} disabled={readOnly || isSMT} />
              )} */}
            </Box>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Details</Typography>
              <Field.Text multiline name="description" sx={{ textAlign: 'justify',  }} disabled={readOnly || isSMT} />
            </Stack>
            {
              comment && (
                <Stack spacing={1.5}>
                  <Typography variant="subtitle2">Resolution</Typography>
                  <Typography variant="body2" sx={{ textAlign: 'justify',  }}>
                    {comment}
                  </Typography>
                </Stack>
              )
            }
            {/* {currentTicket?.comments?.trim() && (
              <Stack spacing={1.5}>
                <Typography variant="subtitle2">Comments</Typography>
                <Field.Text name="comments" label="Comments/Remarks" multiline rows={5} disabled={readOnly && !isSMT} />
              </Stack>
            )} */}
          </Stack>
        </DialogContent>
        {!isClosed && (
          <DialogActions>
            <Button color="inherit" variant="outlined" onClick={onClose}>
              Cancel
            </Button>
            <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
              {currentTicket ? 'Update' : 'Submit'}
            </LoadingButton>
          </DialogActions>
        )}
      </Form>
    </Dialog>
  );
}
