import React, { useState } from 'react';
import { TextField, Chip, Box, IconButton } from '@mui/material';
import { Field } from 'src/components/hook-form';
import { toast } from 'sonner'; // Import toast for error messages

interface EmailInputProps {
  label: string;
  value: string[];
  onChange: (emails: string[]) => void;
}

const EmailInput: React.FC<EmailInputProps> = ({ label, value, onChange }) => {
  const [inputValue, setInputValue] = useState<string>('');

  // Email validation function
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleAddEmail = () => {
    if (!inputValue) return;

    if (!validateEmail(inputValue)) {
      toast.error('Invalid email format');
      return;
    }

    if (value.includes(inputValue)) {
      toast.error('Email already added');
      return;
    }

    onChange([inputValue, ...value]); // Prepend the new email
    setInputValue('');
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
        name=""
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