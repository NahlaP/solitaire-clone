import { useCallback, useState, useEffect } from 'react';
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
  onSave: (note: Partial<Note>) => void;
  onDelete?: (id: string) => void;
  currentNote: Note | null;
};

export default function NewNotesDialog({ open, onClose, onSave, onDelete, currentNote }: Props) {
  const methods = useForm<{ subject: string; body: string; unitId?: string | null }>({
    defaultValues: {
      subject: currentNote?.subject || '',
      body: currentNote?.body || '',
      unitId: currentNote?.unitId || '',
    },
  });

  useEffect(() => {
    methods.reset({
      subject: currentNote?.subject || '',
      body: currentNote?.body || '',
      unitId: currentNote?.unitId || '',
    });
  }, [currentNote, methods]);

  const {
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = methods;

  const handleSubmitNote = (data: { subject: string; body: string; unitId?: string | null }) => {
    const newNote: Partial<Note> = {
      ...currentNote,
      subject: data.subject,
      body: data.body,
      unitId: data.unitId || undefined,
    };
    onSave(newNote);
  };

  return (
    <>
      <Dialog fullWidth maxWidth="md" open={open} onClose={onClose}>
        <Form methods={methods} onSubmit={handleSubmit(handleSubmitNote)}>
          <DialogTitle> {currentNote ? 'Edit Note' : 'New Note'} </DialogTitle>
          <DialogContent dividers>
            <Stack spacing={3} pt={1}>
              <Stack spacing={1.5}>
                <Field.Text name="subject" label="Subject" required />
                <Field.Editor name="body" sx={{ color: 'text.secondary', textAlign: 'justify' }} />
                <Field.Text name="unitId" label="Unit number (optional)" />
              </Stack>
            </Stack>
          </DialogContent>
          <DialogActions>
            {currentNote && (
              <Button
                color="error"
                variant="outlined"
                onClick={() => onDelete && currentNote.id && onDelete(currentNote.id)}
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
