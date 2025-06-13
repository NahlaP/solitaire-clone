import { Box, Card, CardHeader } from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import { useRef } from 'react';
import SignatureCanvas from 'react-signature-canvas';
import { useAuthContext } from 'src/auth/hooks';

const AccountSignature = () => {

  const { user } = useAuthContext();
  const signatureRef = useRef<SignatureCanvas>(null);

  return (
    <Grid container spacing={5} disableEqualOverflow>
      <Grid xs={12} md={12}>
        <Card>
          <CardHeader  
            title="Signature" 
            sx={{ pb: 2, mb:1 }}
          />
          <Box>
            <SignatureCanvas  
              ref={signatureRef}
              canvasProps={{
                height: 200,
              }}
            />
          </Box>
        </Card>
      </Grid>
    </Grid>
  )
}

export default AccountSignature;