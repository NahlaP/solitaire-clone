import { Box, Input, Stack, Typography } from '@mui/material';
import { Iconify } from 'src/components/iconify';
import React, { useRef } from 'react';

interface Props {
  value?: string;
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
        <Typography variant="caption" color="textSecondary">
          {value}
        </Typography>
      )}
    </Stack>
  );
};

export default Form18UploadBox;
