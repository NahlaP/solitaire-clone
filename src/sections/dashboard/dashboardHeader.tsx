import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

import { paths } from 'src/routes/paths';

export default function DashboardHeader() {
  return (
    <Box display="flex" justifyContent="flex-end" alignItems="center" mb={3}>
      <Button variant="contained" color="primary" href={paths.dashboard.notes.root}>
        Notes
      </Button>
    </Box>
  );
}
