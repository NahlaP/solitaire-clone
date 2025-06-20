import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Stack,
  Divider,
  MenuItem,
  Menu,
  Input,
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Field } from 'src/components/hook-form';
import { Form } from 'src/components/hook-form';
import { toast } from 'sonner';
import awsAxios, { baseURL } from 'src/utils/aws-axios';
import { status } from 'nprogress';
import { useAuthContext } from 'src/auth/hooks';
import { useRouter } from 'next/navigation';
import { IUploadUrl } from 'src/types/base';
import axios from 'axios';
import Signature from 'src/components/signature/signature';

const CommentStatusSchema = z.object({
  comment: z.string().optional(),
  status: z.enum(['2', '3', '4', '5'], {
    required_error: 'Status is required',
  }),
});

type CommentStatusFormType = z.infer<typeof CommentStatusSchema>;

type Props = {
  open: boolean;
  onClose: () => void;
  formNumber: number;
  unitId: string;
};

export default function CommentStatusModal({ open, onClose, formNumber, unitId }: Props) {
  const router = useRouter();
  const { user } = useAuthContext();
  const [file, setFile] = useState<File | null>(null);
  const [signatureModal, setSignatureModal] = useState(false);

  const methods = useForm<CommentStatusFormType>({
    resolver: zodResolver(CommentStatusSchema),
    defaultValues: {
      comment: '',
      status: undefined,
    },
  });

  const {
    handleSubmit,
    watch,
    formState: { isSubmitting },
  } = methods;

  const values = watch();

  const handleFormSubmit = async (data: CommentStatusFormType) => {
    try {
      console.log('Reviewer Form Requst Data: ', {
        statusId: parseInt(data.status),
        reviewerComments: data.comment ? data.comment : undefined,
        userId: user?.PK,
        reviewerUploads: file
          ? [
              {
                field: 'reviewerUploads',
                fileName: file.name,
              },
            ]
          : [],
      });

      const { data: response } = await awsAxios.put(
        `/forms/unit/${unitId}/form/${formNumber}/status`,
        {
          statusId: parseInt(data.status),
          reviewerComments: data.comment ? data.comment : undefined,
          userId: user?.PK,
          reviewerUploads: file
            ? [
                {
                  field: 'reviewerUploads',
                  fileName: file.name,
                },
              ]
            : [],
        }
      );

      console.log('Form status response: ', response);

      if (file && Array.isArray(response.data.uploadUrls) && response.data.uploadUrls.length > 0) {
        const uploadUrls: IUploadUrl[] = response.data.uploadUrls;

        await axios.put(uploadUrls[0].uploadUrl, file, {
          headers: {
            'Content-Type': file.type,
          },
        });

        setFile(null); // Clear the file after upload
      }

      toast.success('Form status updated successfully');
      router.refresh();
      onClose();
    } catch (error) {
      toast.error('Error submitting form');
      console.error('Error submitting form:', error);
    }
    onClose();
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
        <DialogTitle>Submit Comment and Status</DialogTitle>
        <Divider />
        <Form methods={methods} onSubmit={handleSubmit(handleFormSubmit)}>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 2 }}>
              <Field.Text
                name="comment"
                label="Comment"
                multiline
                rows={4}
                placeholder="Enter your comment here"
              />
              <Field.Select name="status" label="Status">
                <MenuItem value="2">AWC</MenuItem>
                <MenuItem value="3">R&R</MenuItem>
                <MenuItem value="4">Incomplete</MenuItem>
                <MenuItem value="5">Under Review</MenuItem>
              </Field.Select>
              {(values.status === '3' || values.status === '4') && (
                <Input
                  type="file"
                  fullWidth
                  onChange={(e) => {
                    const selectedFile = (e.target as HTMLInputElement).files?.[0];
                    if (selectedFile) {
                      setFile(selectedFile);
                    }
                  }}
                />
              )}
            </Stack>
          </DialogContent>
          {/* <Divider /> */}
          <DialogActions>
            <Button onClick={onClose} color="inherit" disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" disabled={isSubmitting}>
              Submit
            </Button>
          </DialogActions>
        </Form>
      </Dialog>
      <Signature
        noChild
        isOpen={signatureModal}
        formMode
        onOpenChange={setSignatureModal}
        submitAction={() => {
          // onSubmit();
          handleSubmit(handleFormSubmit)();
          setSignatureModal(false);
        }}
      />
    </>
  );
}
