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
import { Iconify } from 'src/components/iconify';

import { type Note } from 'src/types/notes';

type Props = {
  open: boolean;
  onClose: VoidFunction;
  onSave: (note: Note) => void;
  onDelete?: (id: number) => void;
  currentNote: Note | null;
};

export default function NewNotesDialog({ open, onClose, onSave, onDelete, currentNote }: Props) {
  const methods = useForm<{ subject: string; body: string }>({
    defaultValues: {
      subject: currentNote?.subject || '',
      body: currentNote?.body || '',
    },
  });

  const {
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = methods;

  const handleSubmitNote = (data: { subject: string; body: string }) => {
    const cleanBody =
      new DOMParser().parseFromString(data.body, 'text/html').body?.textContent || '';
    const newNote: Note = {
      id: currentNote?.id || Date.now().toString(),
      subject: data.subject,
      body: cleanBody,
      userId: currentNote?.userId || '', // You may want to update this logic
      date: new Date().toISOString(),
      unitId: currentNote?.unitId,
      isDeleted: currentNote?.isDeleted,
    };
    onSave(newNote);
  };

  return (
    <>
      <Dialog fullWidth maxWidth="md" open={open} onClose={onClose}>
        <Form methods={methods} onSubmit={handleSubmit(handleSubmitNote)}>
          <DialogTitle> {currentNote ? 'Edit Note' : 'New Note'} </DialogTitle>
          <DialogContent dividers>
            <Stack spacing={3}>
              <Stack spacing={1.5}>
                <Field.Text name="subject" label="Subject" sx={{ color: 'text.secondary' }} />
                <Field.Editor name="body" sx={{ color: 'text.secondary', textAlign: 'justify' }} />
              </Stack>
            </Stack>
          </DialogContent>
          <DialogActions>
            {currentNote && (
              <Button
                color="error"
                variant="outlined"
                onClick={() => onDelete && currentNote.id && onDelete(Number(currentNote.id))}
              >
                <Iconify icon="solar:trash-bin-trash-bold" />
                Delete
              </Button>
            )}
            <Button color="inherit" variant="outlined" onClick={onClose}>
              Cancel
            </Button>
            <LoadingButton type="submit" variant="contained" loading={isSubmitting}>
              {currentNote ? 'Save' : 'Add'}
            </LoadingButton>
          </DialogActions>
        </Form>
      </Dialog>
    </>
  );
}
