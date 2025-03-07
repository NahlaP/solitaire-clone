import { useCallback, useState } from 'react';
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
import { Box } from '@mui/material';

// components
import { Form, Field } from 'src/components/hook-form';

import { type Note } from 'src/types/notes';

type Props = {
  open: boolean;
  onClose: VoidFunction;
  onSave: (note: Note) => void;
  currentNote: Note | null;
};

export default function NewNotesDialog({ open, onClose, onSave, currentNote }: Props) {
  const methods = useForm<{ text: string }>({
    defaultValues: {
      text: currentNote?.text || '',
    },
  });

  const {
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = methods;

  const handleSubmitNote = (data: { text: string }) => {
    const cleanText =
      new DOMParser().parseFromString(data.text, 'text/html').body.textContent || '';
    const newNote = {
      id: currentNote?.id || Date.now(),
      text: cleanText,
      date: new Date().toLocaleDateString(),
    };
    onSave(newNote);
  };

  return (
    <>
      <Dialog fullWidth maxWidth="md" open={open} onClose={onClose}>
        <Form methods={methods} onSubmit={handleSubmit(handleSubmitNote)}>
          <DialogTitle> New Note </DialogTitle>
          <DialogContent dividers>
            <Stack spacing={3}>
              <Stack spacing={1.5}>
                <Field.Editor name="text" sx={{ color: 'text.secondary', textAlign: 'justify' }} />
              </Stack>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button color="inherit" variant="outlined" onClick={onClose}>
              Cancel
            </Button>
            <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
              Add
            </LoadingButton>
          </DialogActions>
        </Form>
      </Dialog>
    </>
  );
}
