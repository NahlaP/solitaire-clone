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
import { FILEAPI, IFileRequest, IFileResponse } from 'src/types/official/file';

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
}

// Document type options
const DOCUMENT_TYPES = [
  { value: 'premisesMepMatrix', label: 'Premises MEP Matrix' },
  { value: 'mepCritManual', label: 'MEP Critical Manual' },
  { value: 'archCritManual', label: 'Arch Critical Manual' },
];

export default function OfflineFileUpload({ open, onClose }: OfflineFileUploadProps) {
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

  // Check if user has SMT role for upload permissions
  const canUpload = user?.role === 'SMT';

  // Fetch documents from API
  const fetchDocuments = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log('Fetching documents...');

      // Try the original endpoint with authentication
      const { data } = await awsAxios.get('/documents/');
      console.log('Fetched documents:', data);
      console.log('Documents type:', typeof data);
      console.log('Documents keys:', data ? Object.keys(data) : 'null');

      // Log document counts
      if (data) {
        Object.keys(data).forEach((key) => {
          console.log(`${key}: ${data[key].length} documents`);
        });
      }

      setDocuments(data);
    } catch (err) {
      console.error('Error fetching documents:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch documents');
    } finally {
      setLoading(false);
    }
  };

  // Fetch documents when modal opens
  useEffect(() => {
    if (open) {
      fetchDocuments();
    }
  }, [open]);

  const handleDeleteFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    const fileValue = methods.watch('file') as unknown;
    const documentType = methods.watch('documentType');
    const description = methods.watch('description');

    const files = Array.isArray(fileValue) ? fileValue : fileValue ? [fileValue as File] : [];

    if (files.length === 0) {
      toast.error('Please select a file to upload');
      return;
    }

    if (!documentType) {
      toast.error('Please select a document type');
      return;
    }

    if (!description.trim()) {
      toast.error('Please provide a description');
      return;
    }

    setUploading(true);

    try {
      const file = files[0] as File;

      // Prepare the file request
      const fileRequest: IFileRequest = {
        documentType,
        fileName: file.name,
        uploadedBy: user?.PK || '',
        uploadedByName: `${user?.firstName} ${user?.lastName}`,
        description: description.trim(),
      };

      console.log('File request:', fileRequest);
      console.log('User info:', { PK: user?.PK, name: `${user?.firstName} ${user?.lastName}` });

      // Get presigned URL from backend
      const { data } = await awsAxios.post(FILEAPI, {
        documents: [fileRequest],
      });

      console.log('API response:', data);

      if (Array.isArray(data) && data.length > 0) {
        const response = data[0] as IFileResponse;

        if (response?.uploadUrl) {
          // Upload file to S3 using presigned URL
          await axios.put(response.uploadUrl, file, {
            headers: {
              'Content-Type': file.type,
            },
          });

          // Add to uploaded files list
          setUploadedFiles((prev) => [...prev, file]);

          // Reset form
          methods.reset();

          // Wait a moment for backend processing, then refresh documents list
          setTimeout(async () => {
            console.log('Refreshing documents after upload...');
            await fetchDocuments();
          }, 2000);

          toast.success('File uploaded successfully');
        } else {
          throw new Error('No upload URL received from server');
        }
      } else {
        throw new Error('Invalid response from server');
      }
    } catch (err) {
      console.error('Error uploading file:', err);

      // More detailed error logging
      if (err instanceof Error) {
        console.error('Error message:', err.message);
        console.error('Error stack:', err.stack);
      }

      // Check if it's an axios error
      if (err && typeof err === 'object' && 'response' in err) {
        const axiosError = err as any;
        console.error('Response status:', axiosError.response?.status);
        console.error('Response data:', axiosError.response?.data);
        console.error('Full error object:', axiosError);

        // Show more specific error message
        const errorMessage =
          axiosError.response?.data?.message ||
          axiosError.response?.data?.error ||
          axiosError.message ||
          'Unknown error';
        toast.error(`Upload failed: ${errorMessage}`);
      } else {
        toast.error('Failed to upload file. Please try again.');
      }
    } finally {
      setUploading(false);
    }
  };

  const handleDownload = (downloadUrl: string, fileName: string) => {
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getDocumentTypeColor = (documentType: string) => {
    switch (documentType) {
      case 'premisesMepMatrix':
        return 'primary';
      case 'mepCritManual':
        return 'secondary';
      case 'archCritManual':
        return 'success';
      default:
        return 'default';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Combine all documents from different types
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
        title={`Document Management ${!canUpload ? '(View Only)' : ''}`}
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
                <Typography variant="h6" gutterBottom>
                  Upload New Files
                </Typography>

                <Box sx={{ mb: 2 }}>
                  <Field.Select
                    name="documentType"
                    label="Document Type"
                    placeholder="Select document type"
                  >
                    {DOCUMENT_TYPES.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </Field.Select>
                </Box>

                <Box sx={{ mb: 2 }}>
                  <Field.Text
                    name="description"
                    label="Description"
                    placeholder="Enter file description"
                  />
                </Box>

                <Box sx={{ mb: 2 }}>
                  <Field.Upload name="file" maxSize={52428800} />
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                  <LoadingButton
                    type="button"
                    variant="contained"
                    loading={uploading}
                    disabled={(() => {
                      const fileValue = methods.watch('file') as unknown;
                      const files = Array.isArray(fileValue)
                        ? fileValue
                        : fileValue
                          ? [fileValue as File]
                          : [];
                      const documentType = methods.watch('documentType');
                      const description = methods.watch('description');
                      return files.length === 0 || !documentType || !description.trim();
                    })()}
                    onClick={handleSave}
                  >
                    Upload File
                  </LoadingButton>
                </Box>
              </>
            )}

            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mt: 4,
                mb: 2,
              }}
            >
              <Typography variant="h6" gutterBottom>
                Available Documents
              </Typography>
              <LoadingButton
                onClick={fetchDocuments}
                loading={loading}
                variant="outlined"
                size="small"
                startIcon={<Iconify icon="solar:refresh-bold" />}
              >
                Refresh
              </LoadingButton>
            </Box>

            {loading && (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress />
              </Box>
            )}

            {error && (
              <Box sx={{ py: 2 }}>
                <Typography color="error" variant="body2">
                  Error: {error}
                </Typography>
              </Box>
            )}

            {!loading && !error && (
              <Table sx={{ width: '100%', mt: 2 }} size="small">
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
                      <TableRow key={`${doc.documentType}-${idx}`}>
                        <TableCell>
                          <Typography variant="body2" fontWeight="medium">
                            {doc.fileName}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={doc.category}
                            size="small"
                            color={getDocumentTypeColor(doc.documentType) as any}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" color="text.secondary">
                            {doc.description || 'No description'}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">{doc.uploadedByName}</Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" color="text.secondary">
                            {formatDate(doc.uploadedAt)}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <IconButton
                            aria-label="download"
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

            {canUpload && uploadedFiles.length > 0 && (
              <>
                <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
                  Recently Uploaded Files
                </Typography>
                <Table sx={{ width: '100%', mt: 2 }} size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>File Name</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {uploadedFiles.map((file, idx) => (
                      <TableRow key={idx}>
                        <TableCell>{file.name}</TableCell>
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
                    ))}
                  </TableBody>
                </Table>
              </>
            )}
          </Form>
        </Box>
      </DialogContent>
    </Dialog>
  );
}
