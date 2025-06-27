import { Chip as ChipMain, Box, Card, CardContent, Typography } from '@mui/material';
import React, { useState } from 'react';

interface Props {
  type?: 'success' | 'error';
  message?: string;
  comment?: string; // New prop for the comment
}

const Chip: React.FC<Props> = ({ type = 'success', message = 'APPROVED', comment }) => {
  const [isOpen, setIsOpen] = useState(!!comment); // Open by default if comment is provided

  const toggleCard = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <Box sx={{ position: 'relative', display: 'inline-block', width: '100%' }}>
      <ChipMain
        sx={{ width: '100%', cursor: 'pointer', backgroundColor: '#ade597' }}
        label={message === 'APPROVED' ? 'Approved with Comment' : 'Revise and Resubmit'}
        color={type === 'success' ? 'success' : 'error'}
        onClick={toggleCard} // Toggle the hover card on click
      />
      {isOpen && comment && (
        <Card
          sx={{
            position: 'absolute',
            top: '110%',
            left: 0,
            zIndex: 10,
            width: '100%',
            boxShadow: 3,
            backgroundColor: 'background.paper',
          }}
        >
          <CardContent>
            <Typography variant="body2" color="text.secondary">
              {comment}
            </Typography>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default Chip;
