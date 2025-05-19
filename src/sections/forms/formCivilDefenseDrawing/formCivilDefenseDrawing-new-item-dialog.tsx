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

import { zodResolver } from '@hookform/resolvers/zod';
import { civilDefenseDrawingListItemSchema, civilDefenseDrawingListItemType } from 'src/types/forms/formCivilDefenseDrawing';
import { Input } from '@mui/material';
import { uuidv4 } from 'src/utils/uuidv4';

type Props = {
  open: boolean;
  onClose: VoidFunction;
  onEditCreate: (item: civilDefenseDrawingListItemType) => void;
  newId: number;
  // currentItem?: documentListItem;
};

export default function NewDocumentDialog({
  open,
  onClose,
  onEditCreate,
  newId,
  // currentItem,
}: Props) {
  const methods = useForm<civilDefenseDrawingListItemType>({
    // resolver: yupResolver(snagItemSchema),
    // defaultValues,
    resolver: zodResolver(civilDefenseDrawingListItemSchema),
  });

  const {
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = methods;

  const onSumbit = handleSubmit((data) => {
    onEditCreate({
      ...data,
      id: uuidv4(),
      uploadDate: new Date().toISOString(),
    });
    onClose();
    // reset();
  }, (err) => {
    console.log(err);
    // toast.error("Missing field or file.");
  });

  return (
      <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose}>
        <Form methods={methods} onSubmit={onSumbit}>
        <DialogTitle> {false ? 'Edit Document Item' : 'Add New Document Item'}</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={3} pt={1}>
            <Field.Text
              name="documentName"
              label="Document Name"
              multiline
              rows={1}
            />
            {/* <Field.Text name="documentDetails" label="Document Details" multiline rows={4} /> */}
            <Stack spacing={1.5}>
              <Typography variant="subtitle2">File Reference</Typography>
              {/* <Field.Upload
                name="fileReference"
                multiple
                maxSize={3145728}
                onDrop={handleDrop}
                onDelete={handleRemoveFile}
              /> */}
              <Controller
                name="photoReference"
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
              {/* <Field.Autocomplete name="status" options={['OPEN', 'CLOSED']} /> */}
            </Stack>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button color="inherit" variant="outlined" onClick={onClose}>
            Cancel
          </Button>
          <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
            {/* {currentItem ? 'Save' : 'Add'} */}
            Add
          </LoadingButton>
        </DialogActions>
        </Form>
      </Dialog>
  );
}
