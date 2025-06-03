import { Box, Typography, Button, Stack } from '@mui/material';
import { Iconify } from 'src/components/iconify';

const NoAccess = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '40vh',
        textAlign: 'center',
        backgroundColor: 'background.default',
        padding: 3,
      }}
    >
      <Iconify icon="mdi:lock-alert" width={100} height={100} color="text.secondary" />
      <Typography variant="h4" sx={{ mt: 2, mb: 1 }}>
        Access Denied
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        You don't have permission to access this page. Please contact your administrator if you believe this is a mistake.
      </Typography>
      <Stack direction="row" spacing={2}>
        <Button
          variant="contained"
          color="primary"
          onClick={() => window.history.back()}
        >
          Go Back
        </Button>
        <Button
          variant="outlined"
          color="primary"
          href="/"
        >
          Go to Home
        </Button>
      </Stack>
    </Box>
  );
};

export default NoAccess;