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
import CircularProgress from '@mui/material/CircularProgress';
import { useAuthContext } from 'src/auth/hooks';
import { LoadingButton } from '@mui/lab';
import { toast } from 'sonner';
import awsAxios, { baseURL } from 'src/utils/aws-axios';
import axios from 'axios';
import { FORMFLOW } from 'src/types/forms/form-names';
import DialogActions from '@mui/material/DialogActions';
import DialogTitle from '@mui/material/DialogTitle';
import { getSupportedFileTypes, validateFiles } from 'src/utils/fileHelpers';

interface Document {
  fileId: string;
  originalFilename: string;
  fileKey: string;
  fileType: string;
  fileCategory: string;
  fileSize: number;
  uploadedAt: string;
  uploadedBy: string;
  uploadedByName: string;
  downloadUrl?: string;
}

interface DocumentsResponse {
  PK: string;
  SK: string;
  documentType: string;
  formId: number;
  unitId: string;
  version: number;
  isOffline: boolean;
  uploadedFiles: Document[];
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

interface OfflineFileUploadProps {
  open: boolean;
  onClose: () => void;
  unitId: string;
  formId: number;
}

export default function OfflineFileUpload({
  open,
  onClose,
  unitId,
  formId,
}: OfflineFileUploadProps) {
  const { user } = useAuthContext();
  const methods = useForm({
    defaultValues: {
      files: [], // Change from 'file' to 'files' (array)
      description: '',
    },
  });

  const [documents, setDocuments] = useState<DocumentsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deletingDoc, setDeletingDoc] = useState<Document | null>(null);

  const canUpload = user?.role === 'SMT' || 'LEAD' || 'DELIVERY' || 'DESIGNER' || 'MEP';

  const fetchDocuments = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await awsAxios.get(`/documents/${unitId}/${formId}`);
      setDocuments(data);
    } catch (err: any) {
      console.log('Fetch documents error:', err);
      if (err?.response?.status === 404) {
        setError('No documents yet');
      } else {
        setError('Error loading documents');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) {
      fetchDocuments();
      // Test CORS configuration
      testCorsConfiguration();
    }
  }, [open]);

  const testCorsConfiguration = async () => {
    try {
      console.log('Testing CORS configuration...');
      console.log('Testing from origin: http://localhost:8082');

      // Test OPTIONS request first
      const optionsResponse = await fetch(`${baseURL}/documents/upload`, {
        method: 'OPTIONS',
        headers: {
          'Access-Control-Request-Method': 'POST',
          'Access-Control-Request-Headers':
            'Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token',
        },
      });

      console.log('OPTIONS response status:', optionsResponse.status);
      console.log('OPTIONS response headers:');
      optionsResponse.headers.forEach((value, key) => {
        console.log(`  ${key}: ${value}`);
      });

      // Check specific CORS headers
      const allowOrigin = optionsResponse.headers.get('Access-Control-Allow-Origin');
      const allowMethods = optionsResponse.headers.get('Access-Control-Allow-Methods');
      const allowHeaders = optionsResponse.headers.get('Access-Control-Allow-Headers');

      console.log('🔍 CORS Analysis:');
      console.log(`  Allow-Origin: ${allowOrigin || 'MISSING!'}`);
      console.log(`  Allow-Methods: ${allowMethods || 'MISSING!'}`);
      console.log(`  Allow-Headers: ${allowHeaders || 'MISSING!'}`);

      if (optionsResponse.status === 502) {
        console.error('❌ 502 Error: Server/Gateway issue. Check Lambda logs.');
      } else if (optionsResponse.status === 200) {
        console.log('✅ OPTIONS request successful!');
        if (allowOrigin === '*' || allowOrigin === 'http://localhost:8082') {
          console.log('✅ Origin is allowed');
        } else {
          console.error(`❌ Origin not allowed. Got: ${allowOrigin}`);
        }
      } else {
        console.error(`❌ Unexpected status: ${optionsResponse.status}`);
      }
    } catch (error: any) {
      console.error('CORS test failed:', error);
      if (error?.message?.includes('Origin') && error?.message?.includes('not allowed')) {
        console.error('❌ Origin localhost:8082 is not allowed by the server');
      }
    }
  };

  const handleSave = async () => {
    const filesValue = methods.watch('files') as unknown;
    const description = methods.watch('description');
    const files = Array.isArray(filesValue) ? filesValue : filesValue ? [filesValue as File] : [];

    if (files.length === 0) {
      toast.error('Please select at least one file');
      return;
    }

    // Validate files before upload
    const { validFiles, invalidFiles } = validateFiles(files);

    if (invalidFiles.length > 0) {
      toast.error(`Invalid files: ${invalidFiles.map((f) => f.error).join(', ')}`);
      return;
    }

    if (validFiles.length === 0) {
      toast.error('No valid files to upload');
      return;
    }

    setUploading(true);

    try {
      // Step 1: Request upload URLs for all files
      const { data: uploadFlowRes } = await awsAxios.post('/documents/upload', {
        unitId,
        formId,
        files: validFiles.map((file) => ({ fileName: file.name, fileSize: file.size })),
        userId: user?.PK,
        userDisplayName: `${user?.firstName} ${user?.lastName}`,
      });

      if (!uploadFlowRes.success) {
        toast.error(`Upload flow failed: ${uploadFlowRes.error || 'Unknown error'}`);
        setUploading(false);
        return;
      }

      if (uploadFlowRes.invalidFiles && uploadFlowRes.invalidFiles.length > 0) {
        const errorMessages = uploadFlowRes.invalidFiles.map((f: any) => f.error).join(', ');
        toast.error(`Upload failed: ${errorMessages}`);
        setUploading(false);
        return;
      }

      const uploadInfos = uploadFlowRes.uploadUrls || [];
      if (uploadInfos.length !== validFiles.length) {
        throw new Error('Mismatch between files and upload URLs');
      }

      // Step 2: Upload each file to S3 using its presigned URL
      for (let i = 0; i < validFiles.length; i++) {
        const file = validFiles[i];
        const uploadInfo = uploadInfos[i];
        await axios.put(uploadInfo.uploadUrl, file, {
          headers: { 'Content-Type': uploadInfo.contentType },
        });
      }

      // Step 3: Confirm uploads - Save metadata for all files
      const { data: confirmRes } = await awsAxios.put('/documents/upload', {
        unitId,
        formId,
        uploadedFiles: uploadInfos.map((uploadInfo: any, i: number) => ({
          fileId: uploadInfo.fileId,
          fileName: uploadInfo.fileName,
          fileKey: uploadInfo.fileKey,
          contentType: uploadInfo.contentType,
          fileCategory: uploadInfo.fileCategory,
          fileSize: validFiles[i].size,
          ...(methods.watch('description').trim() && {
            metadata: { description: methods.watch('description') },
          }),
        })),
        userId: user?.PK,
        userDisplayName: `${user?.firstName} ${user?.lastName}`,
      });

      if (!confirmRes.success) {
        toast.error(`Failed to confirm upload: ${confirmRes.error || 'Unknown error'}`);
        setUploading(false);
        return;
      }

      toast.success(confirmRes.message || 'Files uploaded and metadata saved successfully');
      methods.reset();
      await fetchDocuments();
    } catch (err: any) {
      console.error('Upload failed:', err);

      // Check specific CORS and server errors
      if (err?.message?.includes('Origin') && err?.message?.includes('not allowed')) {
        toast.error(
          'CORS Origin Error: localhost:8082 not allowed. Backend needs to allow this origin. Check CORS_ORIGIN_502_FIX.md'
        );
      } else if (err?.message?.includes('preflight') && err?.message?.includes('403')) {
        toast.error(
          'CORS preflight failed (403). The OPTIONS method needs to be configured without authentication for /documents/upload'
        );
      } else if (err?.message?.includes('access control') || err?.code === 'ERR_NETWORK') {
        toast.error(
          'CORS error. Please check with the backend team about CORS configuration for /documents/upload'
        );
      } else if (err?.response?.status === 502) {
        toast.error(
          'Server Gateway Error (502). Check Lambda function logs and API Gateway configuration.'
        );
      } else if (err?.response?.status === 404) {
        toast.error('Upload endpoint not found. The documents API may not be deployed yet.');
      } else if (err?.response?.status === 500) {
        toast.error('Server error. Please try again or contact support.');
      } else {
        toast.error(`Upload failed: ${err?.message || 'Unknown error'}. See console for details.`);
      }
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

  const allDocuments = documents?.uploadedFiles || [];
  console.log('allDocuments:', allDocuments);

  const handleDelete = async () => {
    if (!deletingDoc) return;
    setLoading(true);
    try {
      if (deletingDoc.fileId) {
        await awsAxios.delete(`/documents/${unitId}/${formId}/${deletingDoc.fileId}`, {
          data: { userId: user?.PK },
        });
      } else {
        console.log('Deleting doc:', deletingDoc);
        toast.error('fileId not found in document. Check console for details.');
        setLoading(false);
        return;
      }
      toast.success('Document deleted successfully');
      setDeletingDoc(null);
      setConfirmOpen(false);
      await fetchDocuments();
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete document');
    } finally {
      setLoading(false);
    }
  };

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
      <DialogContent sx={{ maxHeight: 600, overflowY: 'auto' }}>
        <Box p={2}>
          <Form methods={methods} onSubmit={() => {}}>
            {canUpload && (
              <>
                <Box mb={2}>
                  <Typography variant="h6">Upload New Files</Typography>
                  <Typography variant="caption" color="text.secondary">
                    Configured for AWS CORS headers: Content-Type, X-Amz-Date, Authorization,
                    X-Api-Key, X-Amz-Security-Token
                  </Typography>
                </Box>
                {/* <Box mb={2}>
                  <Field.Text name="description" label="Description" />
                </Box> */}
                <Box mb={2}>
                  <Field.Upload
                    name="files"
                    maxSize={104857600}
                    // @ts-ignore
                    accept={getSupportedFileTypes()}
                    multiple // Allow multiple file selection
                  />
                </Box>

                <Box mb={2}>
                  {Array.isArray(methods.watch('files')) && methods.watch('files').length > 0 && (
                    <Box>
                      <Typography variant="subtitle2">Selected Files:</Typography>
                      <ul style={{ margin: 0, paddingLeft: 20 }}>
                        {methods.watch('files').map((file: File, idx: number) => (
                          <li
                            key={idx}
                            style={{ display: 'flex', alignItems: 'center', marginBottom: 4 }}
                          >
                            <span style={{ flex: 1 }}>
                              {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                            </span>
                            <IconButton
                              size="small"
                              onClick={() => {
                                const files = methods.watch('files').slice();
                                files.splice(idx, 1);
                                methods.setValue('files', files);
                              }}
                            >
                              <Iconify icon="solar:trash-bin-trash-bold" width={16} />
                            </IconButton>
                          </li>
                        ))}
                      </ul>
                    </Box>
                  )}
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
              {process.env.NODE_ENV === 'development' && (
                <LoadingButton size="small" onClick={testCorsConfiguration} variant="outlined">
                  Test CORS
                </LoadingButton>
              )}
            </Box>

            {loading && (
              <Box py={4} textAlign="center">
                <CircularProgress />
              </Box>
            )}
            {error && <Typography color="error">{error}</Typography>}

            {!loading && !error && (
              <Box sx={{ maxHeight: 400, overflowY: 'auto' }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>File Name</TableCell>
                      <TableCell>Uploaded By</TableCell>
                      <TableCell>Upload Date</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {allDocuments.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={4} align="center">
                          <Box display="flex" flexDirection="column" alignItems="center" py={4}>
                            <Iconify
                              icon="solar:document-broken"
                              width={40}
                              color="#bdbdbd"
                              style={{ marginBottom: 8 }}
                            />
                            <Typography variant="subtitle1" color="text.secondary">
                              No documents have been uploaded yet.
                            </Typography>
                            <Typography variant="body2" color="text.disabled">
                              Upload a file to get started.
                            </Typography>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ) : (
                      allDocuments.map((doc, idx) => (
                        <TableRow key={idx}>
                          <TableCell>{doc.originalFilename}</TableCell>
                          <TableCell>{doc.uploadedByName}</TableCell>
                          <TableCell>{formatDate(doc.uploadedAt)}</TableCell>
                          <TableCell>
                            <IconButton
                              onClick={() =>
                                handleDownload(doc.downloadUrl || '', doc.originalFilename)
                              }
                              size="small"
                              color="primary"
                              disabled={!doc.downloadUrl}
                            >
                              <Iconify icon="solar:download-bold" width={20} />
                            </IconButton>
                            {canUpload && (
                              <IconButton
                                onClick={() => {
                                  setDeletingDoc(doc);
                                  setConfirmOpen(true);
                                }}
                                size="small"
                                color="error"
                              >
                                <Iconify icon="solar:trash-bin-trash-bold" width={20} />
                              </IconButton>
                            )}
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </Box>
            )}
          </Form>
        </Box>
      </DialogContent>

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this document?</Typography>
          <Typography variant="subtitle2" sx={{ mt: 1 }}>
            {deletingDoc?.originalFilename}
          </Typography>
        </DialogContent>
        <DialogActions>
          <LoadingButton onClick={() => setConfirmOpen(false)} disabled={loading}>
            Cancel
          </LoadingButton>
          <LoadingButton onClick={handleDelete} color="error" loading={loading}>
            Delete
          </LoadingButton>
        </DialogActions>
      </Dialog>
    </Dialog>
  );
}
