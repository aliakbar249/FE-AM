import React, { useState } from 'react';
import { TextField, Chip, Box } from '@mui/material';
import { useController } from 'react-hook-form';

const ChipInputField = ({ name, control, label, rules, ...rest }) => {
  const { field } = useController({
    name,
    control,
    rules,
    defaultValue: []
  });

  const [inputValue, setInputValue] = useState('');

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault(); // Prevent form submission only on Enter key
      if (inputValue.trim()) {
        field.onChange([...field.value, inputValue.trim()]);
        setInputValue('');
      }
    }
  };

  const handleDelete = (chipToDelete) => {
    field.onChange(field.value.filter((chip) => chip !== chipToDelete));
  };

  return (
    <>
      <TextField
        variant="outlined"
        label={label}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        {...rest}
      />
      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 1 }}>
        {field.value.map((chip, index) => (
          <Chip key={index} label={chip} onDelete={() => handleDelete(chip)} />
        ))}
      </Box>
    </>
  );
};

export default ChipInputField;
