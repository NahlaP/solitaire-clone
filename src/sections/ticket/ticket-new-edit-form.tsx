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

import { type ITicket, TicketType, AdminSubType, RDDProcessSubType, ITicketForm, ITicketInput, ITicketMain, extractTicketFromString, IUploadUrl } from 'src/types/ticket';
import { IRoles } from 'src/types/official/user';
import { useAuthContext } from 'src/auth/hooks';
import awsAxios from 'src/utils/aws-axios';
import { toast } from 'sonner';
import axios from 'axios';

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
  const [attachments, setAttachments] = useState<File[]>([]);
  const [existingFiles, setExistingFiles] = useState<{
    fileName: string;
    fileKey: string;
    downloadUrl: string;
  }[]>([]);

  const {
    watch,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = methods;

  // const selectedTicketType = watch('ticketType');
  const isSMT = currentUserRole === 'SMT';

  // RESET ALL VALUES
  useEffect(() => {
    if (open) {
      reset({
        subject: '',
        description: '',
        category: '',
        subCategory: '',
      });
      setIsClosed(false);
    }
  }, [open, reset]);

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
    "User",
    "Company",
    "Category",
    "Unit",
    "Unit Number"
  ]

  useEffect(() => {
    if (currentTicket) {
      // fetch ticket information
      awsAxios(`/tickets/${encodeURIComponent(currentTicket)}`)
        .then((response) => {
          const ticketData = response.data as ITicketMain;
          console.log(ticketData);
          if ("error" in ticketData) { 
            throw null;
          } else {

            reset({
              subject: ticketData.subject,
              description: ticketData.description,
              category: ticketData.category,
              subCategory: ticketData.subCategory,
            });

            if (ticketData.uploads.length > 0 ) {
              setExistingFiles(ticketData.uploads);
            }

            setIsClosed(ticketData.status === 'Closed');

            setComment(ticketData.resolution || null);

          }

        })
        .catch((error) => {
          console.error('Error fetching ticket data', error);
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
          subCategory: data.subCategory,
          submitterId: user?.PK || "",
          submitterName: `${user?.firstName} ${user?.lastName}` || "",
          sendNotifications: true,
        }

        // files
        let existingFiles:{fileName:string}[] = [];

        if (attachments.length > 0) {
          existingFiles = attachments.map((file) => ({fileName: file.name}));
        }

        const serverResponse = await awsAxios.post("/tickets", {
          ...formData,
          // // TODO - DUMMY DATA
          // unitId: "UNIT#1684234567890-x1y2z3",
          uploads: existingFiles
        });

        console.log(serverResponse.data);

        if ("error" in serverResponse.data) {
          toast.error(serverResponse.data.error);
        } else {
          const ticketData = serverResponse.data.ticket as ITicketMain;
          const uploadUrls = serverResponse.data.uploadUrls as IUploadUrl[];

          // Upload files to S3
          if (uploadUrls.length > 0 && attachments.length > 0) {
            
            // run uploads in parallel
            const uploadPromises = uploadUrls.map((uploadUrl, index) => {
              const file = attachments[index];
              const url = uploadUrl.uploadUrl;

              return axios.put(url, file, {
                headers: {
                  'Content-Type': file.type,
                },
              });
            });

            const uploadData = await Promise.all(uploadPromises);
          }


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
            {!currentTicket && (
              <Stack spacing={1.5}>
                <Typography variant="subtitle2">Attachment</Typography>
                <Input
                  name='attachment'
                  type='file'
                  inputProps={{ accept: 'image/*' }}
                  disabled={readOnly || isSMT}
                  onChange={(e) => {
                    const files = (e.target as HTMLInputElement).files;
                    if (files) {
                      const fileArray = Array.from(files);
                      setAttachments(fileArray);
                    }
                  }}
                />
              </Stack>
            )}
            {(currentTicket && !!existingFiles.length ) && (
              <Stack spacing={1.5}>
                <Typography variant="subtitle2">Attachments</Typography>
                {existingFiles.map((file) => (
                  <Box key={file.fileKey} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography variant="body2">{file.fileName}</Typography>
                    <Button
                      component="a"
                      href={file.downloadUrl}
                      download={file.fileName}
                      variant="outlined"
                      size="small"
                    >
                      Download
                    </Button>
                  </Box>
                ))}
              </Stack>
            )}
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
