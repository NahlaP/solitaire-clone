import { Box } from '@mui/material';
import Image from 'next/image';
import { IAddSignature } from 'src/types/signature';

interface Props {
  signatures: IAddSignature[];
}

const SignatureSection: React.FC<Props> = ({ signatures }) => {
  if (!signatures || signatures.length === 0) return null;
  return (
    <Box sx={{ p: 2 }}>
      {signatures.map((signature) => (
        <Box key={signature.id} sx={{ mb: 2, p: 2, border: '1px solid #ccc', borderRadius: '4px' }}>
          <Box sx={{ mb: 1 }}>
            <strong>{signature.name}</strong> -{' '}
            {new Date(signature.dateSigned).toLocaleDateString()}
          </Box>
          <Box sx={{ fontStyle: 'italic' }}>{signature.field}</Box>
          {signature.downloadUrl && (
            <Box sx={{ mt: 1 }}>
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
                <Image
                  src={signature.downloadUrl}
                  alt={`${signature.name}'s signature`}
                  // style={{ maxWidth: '100px', maxHeight: '50px' }}
                  fill
                />
              </div>
            </Box>
          )}
        </Box>
      ))}
    </Box>
  );
};

export default SignatureSection;
