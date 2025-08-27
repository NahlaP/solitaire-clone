'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import ArrowLeftIcon from '@mui/icons-material/ArrowLeft';

type Props = {
  to?: string;                 
  title?: string;              
  label?: string;
  className?: string;
  onDark?: boolean;           
};

export default function BackArrow({
  to,
  title = 'Back',
  label,
  className,
  onDark = true,
}: Props) {
  const router = useRouter();
  const handleClick = () => (to ? router.push(to) : router.back());

  return (
    <Box
      className={className}
      sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
    >
      <Tooltip title={title}>
        <IconButton
          onClick={handleClick}
          aria-label={title}
          size="medium"
          sx={{
            width: 42,
            height: 42,
            borderRadius: '50%',
            bgcolor: onDark ? '#fff' : 'transparent',
            color: onDark ? '#333' : 'inherit',
            border: '1px solid rgba(0,0,0,0.12)',
            boxShadow: onDark ? '0 2px 6px rgba(0,0,0,0.10)' : 'none',
            '&:hover': {
              bgcolor: onDark ? '#f5f5f5' : 'rgba(0,0,0,0.04)',
            },
          }}
        >
          <ArrowLeftIcon />
        </IconButton>
      </Tooltip>

      {label && (
        <Typography
          onClick={handleClick}
          role="link"
          aria-label={title}
          sx={{
            fontSize: 16,
            fontWeight: 500,
            cursor: 'pointer',
            color: onDark ? 'rgba(255,255,255,0.92)' : 'text.primary',
            '&:hover': { textDecoration: 'underline' },
          }}
        >
          {label}
        </Typography>
      )}
    </Box>
  );
}
