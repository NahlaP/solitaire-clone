import { Box, Button, Input, Stack, Typography } from '@mui/material';
import { Iconify } from 'src/components/iconify';
import React, { useRef } from 'react';
import { IUpload } from 'src/types/base';

interface Props {
  value?: IUpload;
  onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  label?: string;
  onRemove?: () => void; // Optional prop for remove action
}

const Form18UploadBox: React.FC<Props> = ({ onFileChange, disabled, label, onRemove, value }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleRemove = () => {
    if (inputRef.current) {
      inputRef.current.value = '';
    }
    if (onRemove) onRemove();
  };

  const handleDownload = () => {
    if (value?.downloadUrl) {
      window.open(value.downloadUrl, '_blank');
    }
  };

  return (
    <Stack spacing={1.5}>
      {label && (
        <Typography variant="body2" color="textSecondary">
          {label}
        </Typography>
      )}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <Input
          type="file"
          onChange={onFileChange}
          disabled={disabled}
          fullWidth
          sx={{ flexGrow: 1 }}
          inputRef={inputRef}
        />
        {onRemove && (
          <Box
            component="button"
            type="button"
            onClick={handleRemove}
            sx={{
              ml: 1,
              background: 'none',
              border: 'none',
              p: 0,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              color: 'error.main',
            }}
          >
            <Iconify icon={'mdi:trash'} width={20} height={20} />
          </Box>
        )}
      </Box>
      {value && (
        <Box>
          <Typography variant="caption" color="textSecondary">
            {value.fileName}
          </Typography>
          <Button
            variant="outlined"
            size="small"
            sx={{ ml: 1, minWidth: 0, px: 1 }}
            onClick={handleDownload}
            disabled={disabled}
            startIcon={<Iconify icon="mdi:download" width={18} height={18} />}
          >
            Download
          </Button>
        </Box>
      )}
    </Stack>
  );
};

export default Form18UploadBox;
