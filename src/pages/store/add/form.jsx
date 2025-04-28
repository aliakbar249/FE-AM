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

// ============================|| Add Type ||============================ //
const validationSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  code: Yup.string().required('Code is required'),
  address: Yup.string(),
  glAccount: Yup.string(),
  status: Yup.string().oneOf(['active', 'inActive']).required('Status is required')
});

const defaultValues = { name: '', code: '', status: 'active', address: '', glAccount: '' };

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
      setValue('address', editObject.address);
      setValue('glAccount', editObject.glAccount);
    }
  }, [editObject, setValue]);

  return (
    <Stack component={'form'} noValidate onSubmit={handleSubmit(onSubmit)}>
      <Grid container spacing={2}>
        <Grid size={6}>
          <FormControl fullWidth error={Boolean(errors.code)}>
            <Controller
              name="code"
              control={control}
              render={({ field }) => (
                <TextField
                size="small"
                  error={Boolean(errors.code)}
                  required
                  id="standard-code-type"
                  type="text"
                  {...field}
                  label="Code"
                  variant="outlined"
                  color="secondary"
                  helperText={errors.code ? errors.code.message : ''}
                  onChange={(e) => {
                    // Remove spaces and convert to uppercase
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
          </FormControl>
        </Grid>
        <Grid size={6}>
          <FormControl fullWidth error={Boolean(errors.name)}>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <TextField
                size="small"
                  required
                  id="standard-name-type"
                  error={Boolean(errors.name)}
                  type="text"
                  {...field}
                  label="Name"
                  variant="outlined"
                  color="secondary"
                  helperText={errors.name ? errors.name.message : ''}
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                    transition: 'box-shadow 0.3s ease'
                  }}
                />
              )}
            />
          </FormControl>
        </Grid>
        <Grid size={6}>
          <FormControl fullWidth error={Boolean(errors.address)}>
            <Controller
              name="address"
              control={control}
              render={({ field }) => (
                <TextField
                size="small"
                  id="standard-address-type"
                  type="text"
                  {...field}
                  label="Address"
                  variant="outlined"
                  color="secondary"
                  helperText={errors.address ? errors.address.message : ''}
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                    transition: 'box-shadow 0.3s ease'
                  }}
                />
              )}
            />
          </FormControl>
        </Grid>
        <Grid size={6}>
          <FormControl fullWidth error={Boolean(errors.glAccount)}>
            <Controller
              name="glAccount"
              control={control}
              render={({ field }) => (
                <TextField
                size="small"
                  id="standard-glAccount-type"
                  type="text"
                  {...field}
                  label="GL Account"
                  variant="outlined"
                  color="secondary"
                  helperText={errors.glAccount ? errors.glAccount.message : ''}
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                    transition: 'box-shadow 0.3s ease'
                  }}
                />
              )}
            />
          </FormControl>
        </Grid>
        <Grid size={12}>
          <FormControl fullWidth error={Boolean(errors.status)}>
            <InputLabel id="status-select-label">Status</InputLabel>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <Select labelId="status-select-label" id="status-select" {...field} variant="outlined" color="secondary" label="Status"
                size="small"
                sx={{
                  backgroundColor: '#EDF3F9',
                  borderRadius: 1,
                  boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                  transition: 'box-shadow 0.3s ease'
                }}>
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inActive">Inactive</MenuItem>
                </Select>
              )}
            />
            <FormHelperText>{errors.status ? errors.status.message : ''}</FormHelperText>
          </FormControl>
        </Grid>
        <Grid size={12}>
          <Stack direction={'row'} justifyContent={'flex-end'} gap={1}>
            <Button variant="outlined" disabled={isPending} onClick={onCancel}>
              Cancel
            </Button>
            <LoadButton variant="contained" disabled={isPending} isLoading={isPending} type="submit">
              {editObject ? 'Save Store' : 'Create Store'}
            </LoadButton>
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
};

export default Form;
