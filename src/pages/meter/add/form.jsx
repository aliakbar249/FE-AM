import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { Autocomplete } from '@mui/material';

// @mui
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

// @project
import LoadButton from 'components/load-button';
import useActiveUnits from 'hooks/data-hooks/useActiveUnits';
import { meterTypeEnum, readingTypeEnum } from 'features/meter/meterSlice';

const validationSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  code: Yup.string().required('Code is required'),
  uomId: Yup.string().required('Unit of measurement is required'),
  status: Yup.string().oneOf(['active', 'inActive']).required('Status is required'),
  readingType: Yup.string().oneOf(readingTypeEnum).required('Reading Type is required'),
  meterType: Yup.string().oneOf(meterTypeEnum).required('Meter Type is required')
});

const defaultValues = {
  uomId: '',
  name: '',
  code: '',
  status: 'active',
  meterType: '',
  readingType: ''
};

const Form = ({ onSubmit, isPending, onCancel, editObject }) => {
  const { data: units, isPending: isUnitPending } = useActiveUnits();

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues,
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
    <Stack component="form" noValidate onSubmit={handleSubmit(onSubmit)}>
      <Grid container spacing={2}>
        <Grid item xs={4}>
          <FormControl fullWidth error={!!errors.code}>
            <Controller
              name="code"
              control={control}
              render={({ field }) => (
                <TextField
                  size="small"
                  required
                  label="Code"
                  variant="outlined"
                  color="secondary"
                  {...field}
                  onChange={(e) => {
                    const formatted = e.target.value.toUpperCase().replace(/\s/g, '');
                    field.onChange(formatted);
                  }}
                  value={field.value ? field.value.toUpperCase() : ''}
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)'
                  }}
                />
              )}
            />
            <FormHelperText>{errors.code?.message}</FormHelperText>
          </FormControl>
        </Grid>

        <Grid item xs={4}>
          <FormControl fullWidth error={!!errors.name}>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <TextField
                  size="small"
                  required
                  label="Name"
                  variant="outlined"
                  color="secondary"
                  {...field}
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)'
                  }}
                />
              )}
            />
            <FormHelperText>{errors.name?.message}</FormHelperText>
          </FormControl>
        </Grid>

        <Grid item xs={4}>
          <FormControl fullWidth error={!!errors.uomId} size="small">
            <Controller
              name="uomId"
              control={control}
              render={({ field }) => (
                <Autocomplete
                  id="unit-autocomplete"
                  options={units || []}
                  getOptionLabel={(option) => option?.name ? `${option.name} (${option.code})` : ''}
                  isOptionEqualToValue={(option, value) => option._id === value._id}
                  value={units?.find((item) => item._id === field.value) || null}
                  onChange={(_, newValue) => field.onChange(newValue ? newValue._id : '')}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Unit of measurement"
                      variant="outlined"
                      color="secondary"
                      size="small"
                      error={!!errors.uomId}
                      helperText={errors.uomId?.message}
                      sx={{
                        backgroundColor: '#EDF3F9',
                        borderRadius: 1,
                        boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)'
                      }}
                    />
                  )}
                  ListboxProps={{
                    style: {
                      maxHeight: 400,
                      overflowY: 'auto'
                    }
                  }}
                />
              )}
            />
            <FormHelperText>{errors.uomId?.message}</FormHelperText>
          </FormControl>
        </Grid>

        <Grid item xs={4}>
          <FormControl fullWidth error={!!errors.readingType} size="small">
            <InputLabel>Reading Type</InputLabel>
            <Controller
              name="readingType"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  label="Reading Type"
                  variant="outlined"
                  color="secondary"
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)'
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
            <FormHelperText>{errors.readingType?.message}</FormHelperText>
          </FormControl>
        </Grid>

        <Grid item xs={4}>
          <FormControl fullWidth error={!!errors.meterType} size="small">
            <InputLabel>Meter Type</InputLabel>
            <Controller
              name="meterType"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  label="Meter Type"
                  variant="outlined"
                  color="secondary"
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)'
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
            <FormHelperText>{errors.meterType?.message}</FormHelperText>
          </FormControl>
        </Grid>

        <Grid item xs={4}>
          <FormControl fullWidth error={!!errors.status} size="small">
            <InputLabel>Status</InputLabel>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  label="Status"
                  variant="outlined"
                  color="secondary"
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)'
                  }}
                >
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inActive">Inactive</MenuItem>
                </Select>
              )}
            />
            <FormHelperText>{errors.status?.message}</FormHelperText>
          </FormControl>
        </Grid>

        <Grid item xs={12}>
          <Stack direction="row" justifyContent="flex-end" gap={1}>
            <Button
              variant="outlined"
              disabled={isPending}
              onClick={onCancel}
              sx={{ padding: '1px 6px', minHeight: '24px', lineHeight: 1 }}
            >
              Cancel
            </Button>

            <LoadButton type="submit" variant="contained" disabled={isPending} isLoading={isPending}>
              {editObject ? 'Save Meter' : 'Create Meter'}
            </LoadButton>
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
};

export default Form;
