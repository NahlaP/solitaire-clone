import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
  Button,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
  Input,
  Typography,
} from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { z } from 'zod';
import { toast } from 'sonner';

import { FILEAPI, IFile, IFileRequest, IFileResponse } from 'src/types/official/file';
import { useFileStore } from 'src/store/useFileStore';
import { useAuthContext } from 'src/auth/hooks';
import awsAxios from 'src/utils/aws-axios';
import axios from 'axios';

interface Props {
  open: boolean;
  currentFile: string | null;
  onClose: () => void;
  onSave: (file: IFile) => void;
}

// Define the zod schema for validation
const FileRequestSchema = z.object({
  documentType: z.string().min(1, 'File type is required'),
  fileName: z.string().min(1, 'File name is required'),
  description: z.string().min(1, 'Description is required'),
  uploadedBy: z.string().min(1, 'Uploaded by is required'),
  uploadedByName: z.string().min(1, 'Uploaded by name is required'),
});

export default function FileDialog({ open, currentFile, onClose, onSave }: Props) {
  const { fileTypes, fetchFiles, files, deleteFile } = useFileStore();
  const { user } = useAuthContext();
  const [form, setForm] = useState<IFileRequest>({
    fileName: '',
    documentType: '',
    description: '',
    uploadedBy: user?.PK || '',
    uploadedByName: `${user?.firstName} ${user?.lastName}`,
  });
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false); // Added loading state

  const onChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setForm((prev) => ({
        ...prev,
        fileName: selectedFile.name,
      }));
      setErrors((prev) => ({ ...prev, fileName: '' })); // Clear fileName error
    }
  };

  const onSubmit = async () => {
    // Validate the form data using zod
    const result = FileRequestSchema.safeParse(form);

    if (!result.success) {
      // Map validation errors to their respective fields
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0]] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    if (!file) {
      setErrors((prev) => ({ ...prev, fileName: 'Please select a file to upload.' }));
      return;
    }

    setLoading(true); // Set loading to true before starting the upload

    try {
      const { data } = await awsAxios.post(FILEAPI, {
        documents: [form],
      });

      // find document type in fileTypes
      const existingFileType = files.find((f) => f.documentType === form.documentType);

      if (existingFileType) {
        deleteFile(existingFileType?.id ?? ''); // Delete existing file if it exists
      }

      if (Array.isArray(data) && data.length > 0) {
        const response = data[0] as IFileResponse | undefined;

        if (response) {
          await axios.put(response.uploadUrl, file, {
            headers: {
              'Content-Type': file.type,
            },
          });

          fetchFiles();
          toast.success('File uploaded successfully');
          onClose();
        }
      }
    } catch (error) {
      toast.error('Something went wrong while uploading the file.');
      console.error('Error uploading file:', error);
    } finally {
      setLoading(false); // Set loading to false after the upload is complete
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Upload File</DialogTitle>
      <DialogContent sx={{ width: 600 }}>
        <Stack spacing={2} pt={1}>
          <FormControl fullWidth error={!!errors.documentType}>
            <InputLabel sx={{ background: '#fff' }} id="file-type-label">
              File Type
            </InputLabel>
            <Select
              value={form.documentType}
              onChange={(e) => {
                setForm({ ...form, documentType: e.target.value });
                setErrors((prev) => ({ ...prev, documentType: '' })); // Clear error
              }}
            >
              {Object.keys(fileTypes).map((value, index) => (
                <MenuItem key={index} value={value}>
                  {value}
                </MenuItem>
              ))}
            </Select>
            {errors.documentType && (
              <Typography color="error" variant="caption">
                {errors.documentType}
              </Typography>
            )}
          </FormControl>
          <TextField
            fullWidth
            label="Description"
            variant="outlined"
            value={form.description}
            onChange={(e) => {
              setForm({ ...form, description: e.target.value });
              setErrors((prev) => ({ ...prev, description: '' })); // Clear error
            }}
            error={!!errors.description}
            helperText={errors.description}
          />
          <Input
            fullWidth
            type="file"
            onChange={onChange}
            inputProps={{ accept: '.pdf, .docx, .xlsx' }}
          />
          {errors.fileName && (
            <Typography color="error" variant="caption">
              {errors.fileName}
            </Typography>
          )}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <LoadingButton
          variant="contained"
          color="primary"
          onClick={onSubmit}
          loading={loading} // Show loading spinner
          disabled={loading} // Disable button while loading
        >
          Upload
        </LoadingButton>
      </DialogActions>
    </Dialog>
  );
}
