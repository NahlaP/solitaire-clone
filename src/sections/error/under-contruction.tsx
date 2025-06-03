import { Box, Typography, Button, Stack } from '@mui/material';
import { Iconify } from 'src/components/iconify';

const UnderConstruction = () => {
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
      <Iconify icon="mdi:construction" width={100} height={100} color="text.secondary" />
      <Typography variant="h4" sx={{ mt: 2, mb: 1 }}>
        Page Under 
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        We're working hard to bring this page to life. Please check back later!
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

export default UnderConstruction;