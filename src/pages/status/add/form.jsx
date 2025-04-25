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
const entities = ['location', 'asset', 'inventory'];
const validationSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  code: Yup.string().required('Code is required'),
  status: Yup.string().oneOf(['active', 'inActive']).required('Status is required'),
  entity: Yup.string().oneOf(entities).required('Entity is required')
});

const defaultValues = { name: '', code: '', status: 'active', entity: '' };

const Form = ({ onSubmit, isPending, onCancel, editObject }) => {
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues: defaultValues,
    resolver: yupResolver(validationSchema)
  });

  const nameValue = watch('name');

  React.useEffect(() => {
    if (nameValue) {
      setValue('code', nameValue);
    } else {
      setValue('code', '');
    }
  }, [nameValue, setValue]);

  React.useEffect(() => {
    if (editObject) {
      setValue('name', editObject.name);
      setValue('code', editObject.code);
      setValue('status', editObject.status);
      setValue('entity', editObject.entity);
    }
  }, [editObject, setValue]);

  return (
    <Stack component={'form'} noValidate onSubmit={handleSubmit(onSubmit)}>
      <Grid container spacing={2}>
        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.entity)} required size="small">
            <InputLabel id="entity-select-label">Entity</InputLabel>
            <Controller
              name="entity"
              control={control}
              render={({ field }) => (
                <Select
                  required
                  labelId="entity-select-label"
                  id="entity-select"
                  {...field}
                  variant="outlined"
                  color="secondary"
                  label="Entity"
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                    transition: 'box-shadow 0.3s ease'
                  }}
                >
                  {entities.map((item) => (
                    <MenuItem key={item} value={item}>
                      {item}
                    </MenuItem>
                  ))}
                </Select>
              )}
            />
            <FormHelperText>{errors.entity ? errors.entity.message : ''}</FormHelperText>
          </FormControl>
        </Grid>
        <Grid size={4}>
        <FormControl fullWidth error={Boolean(errors.name)}>
  <Controller
    name="name"
    control={control}
    render={({ field }) => (
      <TextField
        required
        size="small"
        error={Boolean(errors.name)}
        id="standard-name-type"
        type="text"
        {...field}
        label="Name"
        variant="outlined"
        color="secondary"
        helperText={''}  // Removing helperText from the TextField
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
        {/* <Grid size={6}>
                <FormControl fullWidth error={Boolean(errors.code)}>
                  <Controller
                    name="code"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        id="standard-code-type"
                        type="text"
                        {...field}
                        label="Code"
                        variant="outlined"
                        color="secondary"
                        helperText={errors.code ? errors.code.message : ''}
                      />
                    )}
                  />
                </FormControl>
              </Grid> */}
        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.status)} size="small">
            <InputLabel id="status-select-label">Status</InputLabel>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <Select labelId="status-select-label" id="status-select" {...field} variant="outlined" color="secondary" label="Status"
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
        <Grid size={12}>
          <Stack direction={'row'} justifyContent={'flex-end'} gap={1}>
            <Button variant="outlined" disabled={isPending} onClick={onCancel}>
              Cancel
            </Button>
            <LoadButton variant="contained" disabled={isPending} isLoading={isPending} type="submit">
              {editObject ? 'Save Status' : 'Create Status'}
            </LoadButton>
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
};

export default Form;
