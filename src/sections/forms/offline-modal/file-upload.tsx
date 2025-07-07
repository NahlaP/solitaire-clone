// Updated OfflineFileUpload Modal with Document Upload API Flow

import { Dialog, DialogContent } from '@mui/material';
import { useForm } from 'react-hook-form';
import { Form, Field } from 'src/components/hook-form';
import React, { useState, useEffect } from 'react';
import Table from '@mui/material/Table';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableBody from '@mui/material/TableBody';
import CardHeader from '@mui/material/CardHeader';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import { Iconify } from 'src/components/iconify';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import { useAuthContext } from 'src/auth/hooks';
import { LoadingButton } from '@mui/lab';
import { toast } from 'sonner';
import awsAxios from 'src/utils/aws-axios';
import axios from 'axios';
import { FORMFLOW } from 'src/types/forms/form-names';

interface Document {
  fileName: string;
  documentType: string;
  uploadedAt: string;
  description: string;
  fileKey: string;
  uploadedByName: string;
  uploadedBy: string;
  downloadUrl: string;
}

interface DocumentsResponse {
  premisesMepMatrix: Document[];
  mepCritManual: Document[];
  archCritManual: Document[];
}

interface OfflineFileUploadProps {
  open: boolean;
  onClose: () => void;
  unitId: string;
  formId: number;
}

const DOCUMENT_TYPES = [
  { value: 'premisesMepMatrix', label: 'Premises MEP Matrix' },
  { value: 'mepCritManual', label: 'MEP Critical Manual' },
  { value: 'archCritManual', label: 'Arch Critical Manual' },
];

export default function OfflineFileUpload({
  open,
  onClose,
  unitId,
  formId,
}: OfflineFileUploadProps) {
  const { user } = useAuthContext();
  const methods = useForm({
    defaultValues: {
      file: null,
      documentType: '',
      description: '',
    },
  });

  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [documents, setDocuments] = useState<DocumentsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canUpload = user?.role === 'SMT';

  const fetchDocuments = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await awsAxios.get('/documents/');
      setDocuments(data);
    } catch (err) {
      setError('Failed to fetch documents');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) {
      fetchDocuments();
    }
  }, [open]);

  const handleSave = async () => {
    const fileValue = methods.watch('file') as unknown;
    const documentType = methods.watch('documentType');
    const description = methods.watch('description');
    const files = Array.isArray(fileValue) ? fileValue : fileValue ? [fileValue as File] : [];

    if (files.length === 0 || !documentType || !description.trim()) {
      toast.error('All fields are required');
      return;
    }

    const file = files[0] as File;
    setUploading(true);

    try {
      const { data: uploadUrlRes } = await awsAxios.post('/documents/upload-urls', {
        unitId,
        formId,
        files: [{ fileName: file.name, fileSize: file.size }],
        userId: user?.PK,
        userDisplayName: `${user?.firstName} ${user?.lastName}`,
      });

      const uploadInfo = uploadUrlRes.uploadUrls?.[0];
      if (!uploadInfo?.uploadUrl) throw new Error('No upload URL returned');

      await axios.put(uploadInfo.uploadUrl, file, {
        headers: { 'Content-Type': uploadInfo.contentType },
      });

      await awsAxios.post('/documents/metadata', {
        unitId,
        formId,
        uploadedFiles: [
          {
            fileId: uploadInfo.fileId,
            fileName: uploadInfo.fileName,
            fileKey: `forms/${unitId}/${formId}/documents/${documentType}/${uploadInfo.fileId}.${file.name.split('.').pop()}`,
            contentType: uploadInfo.contentType,
            fileCategory: documentType,
            fileSize: file.size,
          },
        ],
        userId: user?.PK,
        userDisplayName: `${user?.firstName} ${user?.lastName}`,
      });

      toast.success('File uploaded and saved successfully');
      setUploadedFiles((prev) => [...prev, file]);
      methods.reset();
      await fetchDocuments();
    } catch (err) {
      console.error(err);
      toast.error('Upload failed. See console for details.');
    } finally {
      setUploading(false);
    }
  };

  const handleDownload = (url: string, name: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatDate = (date: string) =>
    new Date(date).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

  const allDocuments = documents
    ? [
        ...documents.premisesMepMatrix.map((doc) => ({ ...doc, category: 'Premises MEP Matrix' })),
        ...documents.mepCritManual.map((doc) => ({ ...doc, category: 'MEP Critical Manual' })),
        ...documents.archCritManual.map((doc) => ({ ...doc, category: 'Arch Critical Manual' })),
      ]
    : [];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <CardHeader
        title={`  ${FORMFLOW[formId.toString()].title} ${!canUpload ? '(View Only)' : ''}`}
        sx={{
          px: 3,
          py: 2,
          backgroundColor: (theme) => theme.palette.primary.main,
          color: 'white',
        }}
      />
      <DialogContent>
        <Box p={2}>
          <Form methods={methods} onSubmit={() => {}}>
            {canUpload && (
              <>
                <Typography variant="h6">Upload New Files</Typography>
                <Box mb={2}>
                  <Field.Select name="documentType" label="Document Type">
                    {DOCUMENT_TYPES.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </Field.Select>
                </Box>
                <Box mb={2}>
                  <Field.Text name="description" label="Description" />
                </Box>
                <Box mb={2}>
                  <Field.Upload name="file" maxSize={52428800} />
                </Box>
                <Box display="flex" justifyContent="flex-end">
                  <LoadingButton onClick={handleSave} loading={uploading} variant="contained">
                    Upload File
                  </LoadingButton>
                </Box>
              </>
            )}

            <Box mt={4} mb={2} display="flex" justifyContent="space-between">
              <Typography variant="h6">Available Documents</Typography>
              <LoadingButton
                onClick={fetchDocuments}
                loading={loading}
                size="small"
                variant="outlined"
                startIcon={<Iconify icon="solar:refresh-bold" />}
              >
                Refresh
              </LoadingButton>
            </Box>

            {loading && (
              <Box py={4} textAlign="center">
                <CircularProgress />
              </Box>
            )}
            {error && <Typography color="error">{error}</Typography>}

            {!loading && !error && (
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>File Name</TableCell>
                    <TableCell>Category</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell>Uploaded By</TableCell>
                    <TableCell>Upload Date</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {allDocuments.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} align="center">
                        No documents available
                      </TableCell>
                    </TableRow>
                  ) : (
                    allDocuments.map((doc, idx) => (
                      <TableRow key={idx}>
                        <TableCell>{doc.fileName}</TableCell>
                        <TableCell>
                          <Chip label={doc.category} size="small" />
                        </TableCell>
                        <TableCell>{doc.description}</TableCell>
                        <TableCell>{doc.uploadedByName}</TableCell>
                        <TableCell>{formatDate(doc.uploadedAt)}</TableCell>
                        <TableCell>
                          <IconButton
                            onClick={() => handleDownload(doc.downloadUrl, doc.fileName)}
                            size="small"
                            color="primary"
                          >
                            <Iconify icon="solar:download-bold" width={20} />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            )}
          </Form>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
