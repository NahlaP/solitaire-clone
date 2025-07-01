import React, { useState } from 'react';
import { Button, Modal, Box, Typography, LinearProgress } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';

const FormKOM2DownloadButton: React.FC<{
  file: string;
  onDownload: () => void;
}> = ({ file, onDownload }) => {
  const [open, setOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    if (!downloading) setOpen(false);
  };

  const handleDownload = async () => {
    setDownloading(true);
    setProgress(0);
    try {
      const response = await fetch(file);
      if (!response.ok) {
        console.error('Failed to download file');
        setDownloading(false);
        return;
      }

      const contentLength = response.headers.get('Content-Length');
      if (!contentLength) {
        // fallback: no progress, just download as before
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = file.split('/').pop() || 'downloaded-file';
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.URL.revokeObjectURL(url);
        onDownload();
        setOpen(false);
        setDownloading(false);
        return;
      }

      // Stream the response and update progress
      const total = parseInt(contentLength, 10);
      let loaded = 0;
      const reader = response.body!.getReader();
      const chunks: Uint8Array[] = [];

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          chunks.push(value);
          loaded += value.length;
          setProgress(Math.round((loaded / total) * 100));
        }
      }

      // Combine chunks and download
      const blob = new Blob(chunks);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = file.split('/').pop() || 'downloaded-file';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);

      onDownload();
      setOpen(false);
    } finally {
      setDownloading(false);
      setProgress(0);
    }
  };

  return (
    <>
      <Button
        variant="contained"
        size="small"
        color="primary"
        onClick={handleOpen}
        sx={{ mt: 0.5 }}
      >
        Download File
      </Button>
      <Modal
        open={open}
        onClose={(event, reason) => {
          if (downloading && reason === 'backdropClick') return;
          handleClose();
        }}
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
        disableEscapeKeyDown={downloading}
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 400,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            borderRadius: 1,
          }}
        >
          <Typography id="modal-title" variant="h6" component="h2">
            Confirm Download
          </Typography>
          <Typography id="modal-description" sx={{ mt: 2, mb: 4 }}>
            Downloading this file will tick the checkbox of the form.
          </Typography>
          <LoadingButton
            variant="contained"
            color="primary"
            onClick={handleDownload}
            fullWidth
            loading={downloading}
            disabled={downloading}
          >
            Download File
          </LoadingButton>
          {downloading && (
            <Box sx={{ position: 'absolute', bottom: 0, left: 0, width: '100%' }}>
              <LinearProgress
                variant={progress > 0 ? 'determinate' : 'indeterminate'}
                value={progress}
              />
            </Box>
          )}
        </Box>
      </Modal>
      {/* {downloading && (
        <Box sx={{ position: 'fixed', left: 0, right: 0, top: 0, zIndex: 999999999 }}>
          <LinearProgress
            variant={progress > 0 ? 'determinate' : 'indeterminate'}
            value={progress}
          />
        </Box>
      )} */}
    </>
  );
};

export default FormKOM2DownloadButton;
