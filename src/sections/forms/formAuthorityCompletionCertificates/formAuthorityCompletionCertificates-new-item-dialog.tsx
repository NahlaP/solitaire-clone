import { useCallback } from 'react';
import { Controller, useForm } from 'react-hook-form';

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

import { documentListItemSchema, documentListItemType, type documentListItem } from 'src/types/forms/formAuthorityCompletionCertificates';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@mui/material';
import { uuidv4 } from 'src/utils/uuidv4';
import { toast } from 'sonner';

type Props = {
  open: boolean;
  onClose: VoidFunction;
  onEditCreate: (item: documentListItemType) => void;
  newId: number;
  currentItem?: documentListItem;
};

export default function NewDocumentDialog({
  open,
  onClose,
  onEditCreate,
  newId,
  currentItem,
}: Props) {

  const methods = useForm<documentListItemType>({
    resolver: zodResolver(documentListItemSchema),
  });

  const {
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = methods;

  const onSumbit = handleSubmit((data) => {
    onEditCreate({
      ...data,
      id: uuidv4(),
    });
    onClose();
    // reset();
  }, (err) => {
    console.log(err);
    toast.error("Missing field or file.");
  });

  return (
    <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose}>
      <Form methods={methods} onSubmit={onSumbit}>
          <DialogTitle> {currentItem ? 'Edit Document Item' : 'Add New Document Item'}</DialogTitle>
          <DialogContent dividers>
            <Stack spacing={3} pt={1}>
              <Field.Text
                name="documentName"
                label="Document Name"
                multiline
                rows={1}
              />
              <Stack spacing={1.5}>
                <Typography variant="subtitle2">File Reference</Typography>
                <Controller
                  name="fileReference"
                  control={methods.control}
                  render={({ field }) => (
                    <Input
                      type="file"
                      fullWidth
                      sx={{ mb: 3 }}
                      inputProps={{ accept: "*" }}
                      onChange={e => {
                        const input = e.target as HTMLInputElement;
                        const file = input.files?.[0] || null;
                        field.onChange(file);
                      }}
                    />
                  )}
                />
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
