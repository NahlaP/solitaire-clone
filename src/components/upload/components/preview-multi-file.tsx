import React, { useState } from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import ListItemText from '@mui/material/ListItemText';
import Modal from '@mui/material/Modal';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

import { fData } from 'src/utils/format-number';

import { varAlpha } from 'src/theme/styles';

import { Iconify } from '../../iconify';
import { fileData, FileThumbnail } from '../../file-thumbnail';

import type { FileUploadType, MultiFilePreviewProps } from '../types';

// ----------------------------------------------------------------------

export function MultiFilePreview({
  sx,
  onRemove,
  lastNode,
  thumbnail,
  slotProps,
  firstNode,
  files = [],
}: MultiFilePreviewProps) {
  const [open, setOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileUrl, setFileUrl] = useState<string | null>(null);

  const handleOpen = (file:FileUploadType) => {

    if (file instanceof File) {
      setSelectedFile(file);

      const url = URL.createObjectURL(file);
      console.log(url);
      setFileUrl(url);

      setOpen(true);
    }
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedFile(null);
    setFileUrl(null);
  };

  const renderFirstNode = firstNode && (
    <Box
      component="li"
      sx={{
        ...(thumbnail && {
          width: 'auto',
          display: 'inline-flex',
        }),
      }}
    >
      {firstNode}
    </Box>
  );

  const renderLastNode = lastNode && (
    <Box
      component="li"
      sx={{
        ...(thumbnail && { width: 'auto', display: 'inline-flex' }),
      }}
    >
      {lastNode}
    </Box>
  );

  return (
    <>
      <Box
        component="ul"
        sx={{
          gap: 1,
          display: 'flex',
          flexDirection: 'column',
          ...(thumbnail && {
            flexWrap: 'wrap',
            flexDirection: 'row',
          }),
          ...sx,
        }}
      >
        {renderFirstNode}

        {files.map((file) => {
          const { name, size, preview } = fileData(file);

          return (
            <Box
              component="li"
              key={name}
              sx={{
                py: 1,
                pr: 1,
                pl: 1.5,
                gap: 1.5,
                display: 'flex',
                borderRadius: 1,
                alignItems: 'center',
                border: (theme) =>
                  `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.16)}`,
              }}
            >
              <FileThumbnail file={file} {...slotProps?.thumbnail} />

              <ListItemText
                primary={name}
                secondary={fData(size)}
                secondaryTypographyProps={{ component: 'span', typography: 'caption' }}
              />

              {/* <Box sx={{ display: 'flex', gap: 1 }}>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => handleOpen(file)}
                >
                  View
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  component="a"
                  href={preview}
                  download={name}
                >
                  Download
                </Button>
              </Box> */}

              {onRemove && (
                <IconButton size="small" onClick={() => onRemove(file)}>
                  <Iconify icon="mingcute:close-line" width={16} />
                </IconButton>
              )}
            </Box>
          );
        })}

        {renderLastNode}
      </Box>

      <Modal open={open} onClose={handleClose}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '80%',
            height: '80%',
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {selectedFile && (
            <>
              <Typography variant="h6" component="h2">
                {selectedFile.name}
              </Typography>
              <Box component="iframe" src={selectedFile ? (selectedFile as any).preview + "#toolbar=0&navpanes=0&scrollbar=0" : ""} sx={{ width: '100%', flexGrow: 1, mt: 2 }} />
            </>
          )}
        </Box>
      </Modal>
    </>
  );
}
