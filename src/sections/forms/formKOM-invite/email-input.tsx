import React, { useState } from 'react';
import { TextField, Chip, Box, IconButton } from '@mui/material';
import { Field } from 'src/components/hook-form';

interface EmailInputProps {
  label: string;
  value: string[];
  onChange: (emails: string[]) => void;
}

const EmailInput: React.FC<EmailInputProps> = ({ label, value, onChange }) => {
  const [inputValue, setInputValue] = useState<string>('');

  const handleAddEmail = () => {
    if (inputValue && !value.includes(inputValue)) {
      onChange([inputValue, ...value]); // Prepend the new email
      setInputValue('');
    }
  };

  const handleDeleteEmail = (emailToDelete: string) => () => {
    onChange(value.filter((email) => email !== emailToDelete));
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(event.target.value);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      handleAddEmail();
    }
  };

  return (
    <Box>
      <Field.Text
        name=''
        label={label}
        value={inputValue}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        fullWidth
        InputProps={{
          endAdornment: (
            <IconButton onClick={handleAddEmail}>
              +
            </IconButton>
          ),
        }}
      />
      <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {value.map((email, index) => (
          <Chip
            key={index}
            label={email}
            onDelete={handleDeleteEmail(email)}
          />
        ))}
      </Box>
    </Box>
  );
};

export default EmailInput;