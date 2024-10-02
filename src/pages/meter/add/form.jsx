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

const Form = ({ onSubmit, isPending, onCancel, editObject, children }) => {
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
                          // Remove spaces and convert to uppercase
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
                        error={Boolean(errors.name)}
                        required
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
                <FormControl fullWidth error={Boolean(errors.uomId)} required>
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
              <Grid size={6}>
                <FormControl fullWidth error={Boolean(errors.readingType)} required>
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
              <Grid size={6}>
                <FormControl fullWidth error={Boolean(errors.meterType)} required>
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
              <Grid size={6}>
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
                    {editObject ? 'Save Meter' : 'Create Meter'}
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
