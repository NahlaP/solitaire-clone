import { Dialog, DialogContent } from '@mui/material';
import { useForm } from 'react-hook-form';
import { Form, Field } from 'src/components/hook-form';
import React, { useState } from 'react';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableBody from '@mui/material/TableBody';
import CardHeader from '@mui/material/CardHeader';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import { Iconify } from 'src/components/iconify';

interface OfflineFileUploadProps {
  open: boolean;
  onClose: () => void;
}

export default function OfflineFileUpload({ open, onClose }: OfflineFileUploadProps) {
  const methods = useForm({
    defaultValues: {
      file: null,
    },
  });

  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

  const handleDeleteFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    const fileValue = methods.watch('file') as unknown;
    const files = Array.isArray(fileValue) ? fileValue : fileValue ? [fileValue as File] : [];
    if (files.length) {
      setUploadedFiles((prev) => [...prev, ...files]);
      methods.reset();
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <CardHeader
        title="Form Title"
        sx={{ px: 3, py: 2, backgroundColor: (theme) => theme.palette.primary.main }}
      />
      <DialogContent>
        <Box p={2}>
          <Form methods={methods} onSubmit={() => {}}>
            <Field.Upload name="file" maxSize={52428800} />

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
              <button
                type="button"
                disabled={(() => {
                  const fileValue = methods.watch('file') as unknown;
                  const files = Array.isArray(fileValue)
                    ? fileValue
                    : fileValue
                      ? [fileValue as File]
                      : [];
                  return files.length === 0;
                })()}
                onClick={handleSave}
                style={{
                  background: '#1976d2',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 4,
                  padding: '6px 16px',
                  fontSize: 16,
                  cursor: (() => {
                    const fileValue = methods.watch('file') as unknown;
                    const files = Array.isArray(fileValue)
                      ? fileValue
                      : fileValue
                        ? [fileValue as File]
                        : [];
                    return files.length ? 'pointer' : 'not-allowed';
                  })(),
                  opacity: (() => {
                    const fileValue = methods.watch('file') as unknown;
                    const files = Array.isArray(fileValue)
                      ? fileValue
                      : fileValue
                        ? [fileValue as File]
                        : [];
                    return files.length ? 1 : 0.5;
                  })(),
                }}
              >
                Save
              </button>
            </Box>

            <Table sx={{ width: '100%', mt: 2 }} size="small">
              <TableHead>
                <TableRow>
                  <TableCell>File Name</TableCell>
                  {/*<TableCell>Size (KB)</TableCell>*/}
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {uploadedFiles.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} align="center">
                      No files uploaded
                    </TableCell>
                  </TableRow>
                ) : (
                  uploadedFiles.map((file, idx) => (
                    <TableRow key={idx}>
                      <TableCell>{file.name}</TableCell>
                      {/*<TableCell>{(file.size / 1024).toFixed(2)}</TableCell>*/}
                      <TableCell>
                        <IconButton
                          aria-label="delete"
                          onClick={() => handleDeleteFile(idx)}
                          size="small"
                          color="error"
                        >
                          <Iconify icon="solar:trash-bin-trash-bold" width={20} />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </Form>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
