import { Box, Typography } from '@mui/material';
import Image from 'next/image';
import { IAddSignature } from 'src/types/signature';

interface Props {
  signatures: IAddSignature[];
}

const SignatureSection: React.FC<Props> = ({ signatures }) => {
  if (!signatures || signatures.length === 0) return null;
  return (
    <>
      <Typography>Signed and Acknowledged by:</Typography>
      <Box sx={{ p: 2, display: 'flex', gap: 2 }}>
        {signatures.map((signature) => (
          <Box key={signature.id} sx={{ p: 2 }}>
            {signature.downloadUrl && (
              <Box sx={{ mb: 1 }}>
                <div
                  style={{
                    maxWidth: '120px',
                    maxHeight: '60px',
                    width: '120px',
                    height: '60px',
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                  <Image src={signature.downloadUrl} alt={`${signature.name}'s signature`} fill />
                </div>
              </Box>
            )}
            <Box sx={{ mb: 1, textAlign: 'center' }}>
              <strong>{signature.name}</strong>
            </Box>
            <Box sx={{ fontStyle: 'italic', textAlign: 'center' }}>{signature.field}</Box>
            <Box sx={{ textAlign: 'center' }}>
              {new Date(signature.dateSigned).toLocaleDateString()}
            </Box>
          </Box>
        ))}
      </Box>
    </>
  );
};

export default SignatureSection;
