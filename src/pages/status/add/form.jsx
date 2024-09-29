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
import CircularProgress from '@mui/material/CircularProgress';
import Show from 'components/utils/show';

// ============================|| Add Type ||============================ //
const entities = ['location', 'asset', 'inventory'];
const validationSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  code: Yup.string().required('Code is required'),
  status: Yup.string().oneOf(['active', 'inActive']).required('Status is required'),
  entity: Yup.string().oneOf(entities).required('Entity is required')
});

const defaultValues = { name: '', code: '', status: 'active', entity: '' };

const Form = ({ onSubmit, isPending, onCancel, children }) => {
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

  // Watch the name field
  const nameValue = watch('name');

  // Effect to update code when name changes
  React.useEffect(() => {
    if (nameValue) {
      // Set code to name value, or transform as needed
      setValue('code', nameValue);
    } else {
      setValue('code', ''); // Clear code if name is empty
    }
  }, [nameValue, setValue]);

  return (
    <Stack component={'form'} noValidate onSubmit={handleSubmit(onSubmit)}>
      {children}
      <Stack p={2} alignItems={'center'} justifyContent={'center'} height={'calc(100vh - 82px)'}>
        <Card sx={{ width: '100%', maxWidth: 'md' }}>
          <CardContent>
            <Grid container spacing={2}>
              <Grid size={6}>
                <FormControl fullWidth error={Boolean(errors.entity)}>
                  <InputLabel id="entity-select-label">Entity</InputLabel>
                  <Controller
                    name="entity"
                    control={control}
                    render={({ field }) => (
                      <Select
                        labelId="entity-select-label"
                        id="entity-select"
                        {...field}
                        variant="outlined"
                        color="secondary"
                        label="Entity"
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
              <Grid size={6}>
                <FormControl fullWidth error={Boolean(errors.name)}>
                  <Controller
                    name="name"
                    control={control}
                    render={({ field }) => (
                      <TextField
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
              <Grid size={12}>
                <FormControl fullWidth error={Boolean(errors.status)}>
                  <InputLabel id="status-select-label">Status</InputLabel>
                  <Controller
                    name="status"
                    control={control}
                    render={({ field }) => (
                      <Select
                        labelId="status-select-label"
                        id="status-select"
                        {...field}
                        variant="outlined"
                        color="secondary"
                        label="Status"
                      >
                        <MenuItem value="active">Active</MenuItem>
                        <MenuItem value="inactive">Inactive</MenuItem>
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
                  <Button variant="contained" disabled={isPending} type="submit">
                    <Show.When isTrue={isPending}>
                      <CircularProgress />
                    </Show.When>
                    <span>Create Type</span>
                  </Button>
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
