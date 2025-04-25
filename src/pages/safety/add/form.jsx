import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

// @mui
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid2';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

// @project
import LoadButton from 'components/load-button';
import ChipInputField from 'components/form-fields/chip-inputfield';

// ============================|| Add Type ||============================ //
const validationSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  code: Yup.string().required('Code is required'),
  status: Yup.string().oneOf(['active', 'inActive']).required('Status is required'),
  precaution: Yup.array().min(1, 'At least one precaution is required')
});

const defaultValues = { name: '', code: '', status: 'active', precaution: [] };

const Form = ({ onSubmit, isPending, onCancel, editObject }) => {
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues: defaultValues,
    resolver: yupResolver(validationSchema)
  });

  React.useEffect(() => {
    if (editObject) {
      setValue('name', editObject.name);
      setValue('code', editObject.code);
      setValue('status', editObject.status);
      setValue('precaution', editObject.precaution);
    }
  }, [editObject, setValue]);

  return (
    <Stack component={'form'} noValidate onSubmit={handleSubmit(onSubmit)}>
      <Grid container spacing={2}>
        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.code)}>
          <Controller
    name="code"
    control={control}
    render={({ field }) => (
      <TextField
        size="small"
        required
        id="standard-code-type"
        type="text"
        {...field}
        label="Code"
        variant="outlined"
        color="secondary"
        error={Boolean(errors.code)}
        onChange={(e) => {
          const upperCasedValue = e.target.value.toUpperCase().replace(/\s/g, '');
          field.onChange(upperCasedValue);
        }}
        value={field.value ? field.value.toUpperCase() : ''}
        sx={{
          backgroundColor: '#EDF3F9',
          borderRadius: 1,
          boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
          transition: 'box-shadow 0.3s ease'
        }}
      />
    )}
  />
  {errors.code && (
    <FormHelperText sx={{ color: '#d32f2f', fontWeight: 500 }}>
      {errors.code.message}
    </FormHelperText>
  )}
</FormControl>
        </Grid>
        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.name)}>
          <Controller
    name="name"
    control={control}
    render={({ field }) => (
      <TextField
        size="small"
        required
        id="standard-name-type"
        type="text"
        {...field}
        label="Name"
        variant="outlined"
        color="secondary"
        error={Boolean(errors.name)}
        sx={{
          backgroundColor: '#EDF3F9',
          borderRadius: 1,
          boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
          transition: 'box-shadow 0.3s ease'
        }}
      />
    )}
  />
  {errors.name && (
    <FormHelperText sx={{ color: '#d32f2f', fontWeight: 500 }}>
      {errors.name.message}
    </FormHelperText>
  )}
</FormControl>
        </Grid>
        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.status)} required size="small">
            <InputLabel id="status-select-label">Status</InputLabel>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <Select
                  required
                  labelId="status-select-label"
                  id="status-select"
                  {...field}
                  variant="outlined"
                  color="secondary"
                  label="Status"
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                    transition: 'box-shadow 0.3s ease'
                  }}
                >
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inActive">Inactive</MenuItem>
                </Select>
              )}
            />
            <FormHelperText>{errors.status ? errors.status.message : ''}</FormHelperText>
          </FormControl>
        </Grid>
        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.precaution)} required>
            <ChipInputField size="small" required id="standard-precaution-type" name="precaution" control={control} label="Precaution"
              sx={{
                backgroundColor: '#EDF3F9',
                borderRadius: 1,
                boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                transition: 'box-shadow 0.3s ease'
              }} />
            <FormHelperText>{errors.precaution ? errors.precaution.message : ''}</FormHelperText>
          </FormControl>
        </Grid>
        <Grid size={8}>
          <Stack direction={'row'} justifyContent={'flex-end'} gap={1}>
          <Button
  variant="outlined"
  disabled={isPending}
  onClick={onCancel}
  sx={{ padding: '1px 6px', minHeight: '24px', lineHeight: 1 }}
>
  Cancel
</Button>


            <LoadButton variant="contained" disabled={isPending} isLoading={isPending} type="submit">
              {editObject ? 'Save Safety' : 'Create Safety'}
            </LoadButton>
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
};

export default Form;
