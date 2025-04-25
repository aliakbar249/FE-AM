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
import useActiveUnits from 'hooks/data-hooks/useActiveUnits';
import { meterTypeEnum, readingTypeEnum } from '../context';

// ============================|| Add Type ||============================ //

const validationSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  code: Yup.string().required('Code is required'),
  uomId: Yup.string().required('Unit of measurement is required'),
  status: Yup.string().oneOf(['active', 'inActive']).required('Status is required'),
  readingType: Yup.string().oneOf(readingTypeEnum).required('Reading Type is required'),
  meterType: Yup.string().oneOf(meterTypeEnum).required('Meter Type is required')
});

const defaultValues = { uomId: '', name: '', code: '', status: 'active', meterType: '', readingType: '' };

const Form = ({ onSubmit, isPending, onCancel, editObject }) => {
  const { data: units, isPending: isUnitPending } = useActiveUnits();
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
      setValue('meterType', editObject.meterType);
      setValue('readingType', editObject.readingType);
    }
  }, [editObject, setValue]);

  React.useEffect(() => {
    if (!isUnitPending && editObject) {
      setValue('uomId', editObject.uomId);
    }
  }, [isUnitPending, editObject, setValue]);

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
          <FormControl fullWidth error={Boolean(errors.uomId)} required size="small">
            <InputLabel id="status-select-label">Unit of measurement</InputLabel>
            <Controller
              name="uomId"
              control={control}
              render={({ field }) => (
                <Select
                  required
                  labelId="uomId-select-label"
                  id="uomId-select"
                  {...field}
                  variant="outlined"
                  color="secondary"
                  label="Unit of measurement"
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                    transition: 'box-shadow 0.3s ease'
                  }}
                >
                  {units?.map((unit) => (
                    <MenuItem key={unit._id} value={unit._id}>
                      {unit.name} ({unit.code})
                    </MenuItem>
                  ))}
                </Select>
              )}
            />
            <FormHelperText>{errors.readingType ? errors.readingType.message : ''}</FormHelperText>
          </FormControl>
        </Grid>
        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.readingType)} required size="small">
            <InputLabel id="status-select-label">Reading Type</InputLabel>
            <Controller
              name="readingType"
              control={control}
              render={({ field }) => (
                <Select
                  required
                  labelId="readingType-select-label"
                  id="readingType-select"
                  {...field}
                  variant="outlined"
                  color="secondary"
                  label="Reading Type"
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                    transition: 'box-shadow 0.3s ease'
                  }}
                >
                  {readingTypeEnum.map((rt) => (
                    <MenuItem key={rt} value={rt}>
                      {rt}
                    </MenuItem>
                  ))}
                </Select>
              )}
            />
            <FormHelperText>{errors.readingType ? errors.readingType.message : ''}</FormHelperText>
          </FormControl>
        </Grid>
        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.meterType)} required size="small">
            <InputLabel id="status-select-label">Meter Type</InputLabel>
            <Controller
              name="meterType"
              control={control}
              render={({ field }) => (
                <Select
                  required
                  labelId="meterType-select-label"
                  id="meterType-select"
                  {...field}
                  variant="outlined"
                  color="secondary"
                  label="Meter Type"
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                    transition: 'box-shadow 0.3s ease'
                  }}
                >
                  {meterTypeEnum.map((mt) => (
                    <MenuItem key={mt} value={mt}>
                      {mt}
                    </MenuItem>
                  ))}
                </Select>
              )}
            />
            <FormHelperText>{errors.meterType ? errors.meterType.message : ''}</FormHelperText>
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
        <Grid size={12}>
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
              {editObject ? 'Save Meter' : 'Create Meter'}
            </LoadButton>
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
};

export default Form;
