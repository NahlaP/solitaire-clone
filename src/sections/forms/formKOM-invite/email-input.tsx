import React, { useState } from 'react';
import { TextField, Chip, Box, IconButton } from '@mui/material';
import { Field } from 'src/components/hook-form';
import { toast } from 'sonner'; // Import toast for error messages

interface EmailInputProps {
  label: string;
  value: string[];
  onChange: (emails: string[]) => void;
  disabled?: boolean; // New disabled prop
}

const EmailInput: React.FC<EmailInputProps> = ({ label, value, onChange, disabled = false }) => {
  const [inputValue, setInputValue] = useState<string>('');

  // Email validation function
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleAddEmail = () => {
    if (!inputValue || disabled) return;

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
    if (disabled) return;
    onChange(value.filter((email) => email !== emailToDelete));
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    setInputValue(event.target.value);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;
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
            <IconButton onClick={handleAddEmail} disabled={disabled}>
              +
            </IconButton>
          ),
        }}
        disabled={disabled} // Disable the input field
      />
      <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {value.map((email, index) => (
          <Chip
            key={index}
            label={email}
            onDelete={handleDeleteEmail(email)}
            disabled={disabled} // Disable chip deletion
          />
        ))}
      </Box>
    </Box>
  );
};

export default EmailInput;