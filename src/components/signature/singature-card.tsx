import { Box, Stack, Typography } from '@mui/material';

export interface Signature {
  userId: string;
  imageUrl: string;
  name: string;
  description: string;
  date: string; // Optional date field
}

interface SignatureCardProps {
  signatures: Signature[];
}

const SignatureCard: React.FC<SignatureCardProps> = ({ signatures = [] }) => {
  if (signatures.length === 0) return null;

  return (
    <Box>
      <Typography>Signed by</Typography>
      <Stack direction="row" spacing={2} alignItems="center">
        {signatures.map((signature, index) => (
          <Box key={index} sx={{ textAlign: 'center' }}>
            <img
              src={signature.imageUrl}
              alt={signature.name}
              style={{ width: '100px', height: 'auto', borderRadius: '8px' }}
            />

            <Typography variant="body2" sx={{ mt: 1 }}>
              {signature.name}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {signature.description}
            </Typography>
            {/* <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              {signature.description}
            </Typography> */}
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

export default SignatureCard;
