import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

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
  MenuItem,
  Input,
} from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';

// components
import { Form, Field } from 'src/components/hook-form';

import { type ITicket, TicketType, AdminSubType, RDDProcessSubType, ITicketForm, ITicketInput, ITicketMain, extractTicketFromString } from 'src/types/ticket';
import { IRoles } from 'src/types/official/user';
import { useAuthContext } from 'src/auth/hooks';
import awsAxios from 'src/utils/aws-axios';
import { toast } from 'sonner';

const ticketSchema = z.object({
  subject: z.string().min(1, 'Subject is required'),
  description: z.string().min(1, 'Description is required'),
  category: z.string().min(1, 'Category is required'),
  subCategory: z.string().min(1, 'Sub-category is required'),
});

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
  const methods = useForm<z.infer<typeof ticketSchema>>({
    resolver: zodResolver(ticketSchema),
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

  const subCategory = [
    "RDD Process - Unit Number",
    "Admin - User",
    "Admin - Company",
    "Admin - Category",
    "Admin - Unit",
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

  const onSubmit = async(data: any) => { 
    try {

      const isValid = ticketSchema.safeParse(data);

      if (isValid.success) {
        const formData:ITicketForm = {
          subject: data.subject,
          description: data.description,
          category: data.category,
          // subCategory: data.subCategory,
          subCategory: "RDD Process - Unit Number",
          submitterId: user?.PK || "",
          submitterName: `${user?.firstName} ${user?.lastName}` || "",
          sendNotifications: true,
        }

        const serverResponse = await awsAxios.post("/tickets", {
          ...formData,
          unitId: "UNIT#1684234567890-x1y2z3"
        });

        if ("error" in serverResponse.data) {
          toast.error(serverResponse.data.error);
        } else {
          const ticketData = serverResponse.data as ITicketMain;

          // const parseData = extractTicketFromString(ticketData.GSI1SK);

          onEditCreate({
            id: ticketData.PK,
            subject: ticketData.subject,
            status: ticketData.status,
            type: ticketData.category as TicketType,
            dateSubmitted: ticketData.dateSubmitted,
          });


          toast.success('Ticket submitted successfully');
        }

      }

    } catch (err)  {

      console.error(err);
      toast.error('Error submitting ticket');
    }
    // if (readOnly) return;
    // console.log('Submitted Data:', data);
    // onEditCreate(data);
    // onClose();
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
              <Field.Text
                name="subject"
                label="Subject"
                error={!!methods.formState.errors.subject}
                helperText={methods.formState.errors.subject?.message}
                disabled={readOnly || isSMT}
              />
            </Box>
            <Box
              columnGap={2}
              rowGap={3}
              display="grid"
              gridTemplateColumns={{
                xs: 'repeat(1, 1fr)',
                md: 'repeat(2, 1fr)', // Display Ticket Type and Sub-category side by side
              }}
            >
              <Field.Select
                name="category"
                label="Ticket Type"
                error={!!methods.formState.errors.category}
                helperText={methods.formState.errors.category?.message}
                disabled={readOnly || isSMT}
              >
                {subTickets.map((type) => (
                  <MenuItem key={type} value={type}>
                    {type}
                  </MenuItem>
                ))}
              </Field.Select>

              <Field.Select
                name="subCategory"
                label="Sub-category"
                error={!!methods.formState.errors.subCategory}
                helperText={methods.formState.errors.subCategory?.message}
                disabled={readOnly || isSMT}
              >
                {subCategory.map((sub) => (
                  <MenuItem key={sub} value={sub}>
                    {sub}
                  </MenuItem>
                ))}
              </Field.Select>
            </Box>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Details</Typography>
              <Field.Editor
                name="description"
                error={!!methods.formState.errors.description}
                helperText={methods.formState.errors.description?.message}
                readOnly={readOnly || isSMT}
              />
            </Stack>
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">Attachment</Typography>
              <Input
                name='attachment'
                type='file'
                inputProps={{ accept: 'image/*' }}
                disabled={readOnly || isSMT}
              />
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
