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
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';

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

const Form = ({ onSubmit, isPending, onCancel, editObject, children }) => {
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
      {children}
      <Stack p={2} alignItems={'center'} justifyContent={'center'} height={'calc(100vh - 82px)'}>
        <Card sx={{ width: '100%', maxWidth: 'md' }}>
          <CardContent>
            <Grid container spacing={2}>
              <Grid size={6}>
                <FormControl fullWidth error={Boolean(errors.code)}>
                  <Controller
                    name="code"
                    control={control}
                    render={({ field }) => (
                      <TextField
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
                          const upperCasedValue = e.target.value.toUpperCase().replace(/\s/g, '');
                          field.onChange(upperCasedValue);
                        }}
                        value={field.value ? field.value.toUpperCase() : ''}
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
                        required
                        error={Boolean(errors.name)}
                        id="standard-name-type"
                        type="text"
                        {...field}
                        label="Name"
                        variant="outlined"
                        color="secondary"
                        helperText={errors.name ? errors.name.message : ''}
                      />
                    )}
                  />
                </FormControl>
              </Grid>
              <Grid size={6}>
                <FormControl fullWidth error={Boolean(errors.country)} required>
                  <InputLabel id="entity-select-label">Country</InputLabel>
                  <Controller
                    name="country"
                    control={control}
                    render={({ field }) => (
                      <Select
                        required
                        labelId="country-select-label"
                        id="country-select"
                        {...field}
                        variant="outlined"
                        color="secondary"
                        label="Country"
                        MenuProps={{
                          PaperProps: {
                            style: {
                              maxHeight: 200, // Set max height for dropdown
                              overflowY: 'auto' // Enable scrolling
                            }
                          }
                        }}
                      >
                        {countries.map((item) => (
                          <MenuItem key={item.code} value={item.code}>
                            {item.name}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                  <FormHelperText>{errors.entity ? errors.entity.message : ''}</FormHelperText>
                </FormControl>
              </Grid>
              <Grid size={6}>
                <FormControl fullWidth error={Boolean(errors.city)}>
                  <Controller
                    name="city"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        required
                        id="standard-city-type"
                        error={Boolean(errors.city)}
                        type="text"
                        {...field}
                        label="City"
                        variant="outlined"
                        color="secondary"
                        helperText={errors.city ? errors.city.message : ''}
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
                        required
                        error={Boolean(errors.address)}
                        id="standard-address-type"
                        type="text"
                        {...field}
                        label="Address"
                        variant="outlined"
                        color="secondary"
                        helperText={errors.address ? errors.address.message : ''}
                      />
                    )}
                  />
                </FormControl>
              </Grid>
              <Grid size={6}>
                <FormControl fullWidth error={Boolean(errors.phone)}>
                  <Controller
                    name="phone"
                    control={control}
                    render={({ field }) => (
                      <PhoneField
                        {...field}
                        inputProps={{
                          name: 'phone',
                          required: true
                        }}
                        country={'us'}
                        onChange={(phone) => field.onChange(phone)}
                        inputStyle={{
                          width: '100%',
                          borderColor: errors.phone ? palette.error.main : undefined
                        }}
                      />
                    )}
                  />
                  <FormHelperText>{errors.phone ? errors.phone.message : ''}</FormHelperText>
                </FormControl>
              </Grid>
              <Grid size={12}>
                <FormControl fullWidth error={Boolean(errors.status)} required>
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
                    {editObject ? 'Save Supplier' : 'Create Supplier'}
                  </LoadButton>
                </Stack>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Stack>
    </Stack>
  );
};

export default Form;
