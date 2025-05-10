import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  Button,
} from '@mui/material';
import { LoadingButton } from '@mui/lab';

import { Upload } from 'src/components/upload';

import { IFile } from 'src/types/official/file';

interface Props {
  open: boolean;
  currentFile: string | null;
  onClose: () => void;
  onSave: (file: IFile) => void;
}

export default function FileDialog({ open, currentFile, onClose, onSave }: Props) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Upload File</DialogTitle>
      <DialogContent sx={{ width: 600 }}>
        <Stack spacing={2} pt={1}>
          <Upload />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <LoadingButton variant="contained" color="primary">
          Upload
        </LoadingButton>
      </DialogActions>
    </Dialog>
  );
}
