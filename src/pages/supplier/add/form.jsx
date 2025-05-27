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
import { Autocomplete } from '@mui/material';

// @project
import LoadButton from 'components/load-button';
import countries from 'utils/country.json';
import PhoneField from 'components/form-fields/phone-input';
import { useTheme } from '@mui/material';
// ============================|| Add Type ||============================ //

const validationSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  code: Yup.string().required('Code is required'),
  status: Yup.string().oneOf(['active', 'inActive']).required('Status is required'),
  country: Yup.string().required('Country is required'),
  city: Yup.string().required('City is required'),
  address: Yup.string().required('Address is required'),
  phone: Yup.string().required('Phone is required')
});

const defaultValues = { name: '', code: '', status: 'active', country: '', city: '', address: '', phone: '' };

const Form = ({ onSubmit, isPending, onCancel, editObject }) => {
  const { palette } = useTheme();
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
      setValue('country', editObject.country);
      setValue('city', editObject.city);
      setValue('address', editObject.address);
      setValue('phone', editObject.phone);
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
            {errors.code && <FormHelperText sx={{ color: '#d32f2f', fontWeight: 500 }}>{errors.code.message}</FormHelperText>}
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
                  error={Boolean(errors.name)}
                  id="standard-name-type"
                  type="text"
                  {...field}
                  label="Name"
                  variant="outlined"
                  color="secondary"
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                    transition: 'box-shadow 0.3s ease'
                  }}
                />
              )}
            />
            {errors.name && <FormHelperText sx={{ color: '#d32f2f', fontWeight: 500 }}>{errors.name.message}</FormHelperText>}
          </FormControl>
        </Grid>
        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.country)} required size="small">
            <Controller
              name="country"
              control={control}
              render={({ field }) => (
                <Autocomplete
                  id="country-autocomplete"
                  options={countries}
                  getOptionLabel={(option) => option?.name || ''}
                  isOptionEqualToValue={(option, value) => option.code === value.code}
                  value={countries.find((item) => item.code === field.value) || null}
                  onChange={(_, newValue) => field.onChange(newValue ? newValue.code : '')}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Country"
                      variant="outlined"
                      color="secondary"
                      size="small"
                      required
                      error={Boolean(errors.country)}
                      helperText={errors.country ? errors.country.message : ''}
                      sx={{
                        backgroundColor: '#EDF3F9',
                        borderRadius: 1,
                        boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)',
                        transition: 'box-shadow 0.3s ease'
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
            <FormHelperText>{errors.country ? errors.country.message : ''}</FormHelperText>
          </FormControl>
        </Grid>
        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.city)}>
            <Controller
              name="city"
              control={control}
              render={({ field }) => (
                <TextField
                  size="small"
                  required
                  id="standard-city-type"
                  error={Boolean(errors.city)}
                  type="text"
                  {...field}
                  label="City"
                  variant="outlined"
                  color="secondary"
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                    transition: 'box-shadow 0.3s ease'
                  }}
                />
              )}
            />
            {errors.city && <FormHelperText sx={{ color: '#d32f2f', fontWeight: 500 }}>{errors.city.message}</FormHelperText>}
          </FormControl>
        </Grid>
        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.address)}>
            <Controller
              name="address"
              control={control}
              render={({ field }) => (
                <TextField
                  size="small"
                  required
                  error={Boolean(errors.address)}
                  id="standard-address-type"
                  type="text"
                  {...field}
                  label="Address"
                  variant="outlined"
                  color="secondary"
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                    transition: 'box-shadow 0.3s ease'
                  }}
                />
              )}
            />
            {errors.address && <FormHelperText sx={{ color: '#d32f2f', fontWeight: 500 }}>{errors.address.message}</FormHelperText>}
          </FormControl>
        </Grid>
        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.phone)} size="small">
            <Controller
              name="phone"
              control={control}
              render={({ field }) => (
                <PhoneField
                  size="small"
                  {...field}
                  inputProps={{
                    name: 'phone',
                    required: true
                  }}
                  country="us"
                  onChange={(phone) => field.onChange(phone)}
                  inputStyle={{
                    width: '100%',
                    borderColor: errors.phone ? '#d32f2f' : '#c4c4c4', // Red border on error
                    backgroundColor: errors.phone ? '#FFCDD2' : '#EDF3F9', // Red background on error
                    boxShadow: errors.phone ? '0px 4px 8px rgba(220, 0, 0, 0.2)' : '0px 4px 8px rgba(0, 0, 0, 0.1)' // Shadow on error
                  }}
                />
              )}
            />
            <FormHelperText>{errors.phone ? errors.phone.message : ''}</FormHelperText>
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
        <Grid size={8}>
          <Stack direction={'row'} justifyContent={'flex-end'} gap={1}>
            <Button variant="outlined" disabled={isPending} onClick={onCancel}>
              Cancel
            </Button>
            <LoadButton variant="contained" disabled={isPending} isLoading={isPending} type="submit">
              {editObject ? 'Save Supplier' : 'Create Supplier'}
            </LoadButton>
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
};

export default Form;
