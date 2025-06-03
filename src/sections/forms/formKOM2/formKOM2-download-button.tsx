import React, { useState } from 'react';
import { Button, Modal, Box, Typography, Stack } from '@mui/material';

const FormKOM2DownloadButton:React.FC<{
  file:string;
  onDownload: () => void;
}> = ({
  file,
  onDownload,
}) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleDownload = async () => {

    // download the file
    const response = await fetch(file);
    if (!response.ok) {
      console.error('Failed to download file');
      return;
    }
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

    // Logic to download the file
    console.log('File downloaded');
    handleClose();
  };

  return (
    <>
      <Button variant="contained" size="small" color="primary" onClick={handleOpen} sx={{ mt: 0.5 }}>
        Download File
      </Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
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
          <Button variant="contained" color="primary" onClick={handleDownload} fullWidth>
            Download File
          </Button>
        </Box>
      </Modal>
    </>
  );
};

export default FormKOM2DownloadButton;