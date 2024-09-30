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

// ============================|| Add Type ||============================ //
const entities = ['location', 'asset', 'inventory'];
const validationSchema = Yup.object().shape({
  parentId: Yup.string().notRequired(),
  name: Yup.string().required('Name is required'),
  code: Yup.string().required('Code is required'),
  status: Yup.string().oneOf(['active', 'inActive']).required('Status is required'),
  locGlAccount: Yup.string().required('GL Account is required'),
  locMeterId: Yup.string().required('Meter is required'),
  safetyTypeId: Yup.string().required('Safety is required'),
  typeId: Yup.string().required('Type is required'),
  locStatusVal: Yup.string().required('Location status is required'),
  locAddress: Yup.string().required('Address is required')
});

const defaultValues = { name: '', code: '', status: 'active', locMeterId: '', safetyTypeId: '', locGlAccount: '', typeId: '' };

const Form = ({ onSubmit, isPending, onCancel, editObject, children }) => {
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
      {children}
      <Stack p={2} alignItems={'center'} justifyContent={'center'} height={'calc(100vh - 82px)'}>
        <Card sx={{ width: '100%', maxWidth: 'md' }}>
          <CardContent>
            <Grid container spacing={2}>
              <Grid size={12}>
                <FormControl fullWidth error={Boolean(errors.parentId)}>
                  <InputLabel id="entity-select-label">Parent</InputLabel>
                  <Controller
                    name="parentId"
                    control={control}
                    render={({ field }) => (
                      <Select
                        labelId="parentId-select-label"
                        id="parentId-select"
                        {...field}
                        variant="outlined"
                        color="secondary"
                        label="Parent"
                      >
                        {entities.map((item) => (
                          <MenuItem key={item} value={item}>
                            {item}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                  <FormHelperText>{errors.parentId ? errors.parentId.message : ''}</FormHelperText>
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
              <Grid size={6}>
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
              </Grid>
              <Grid size={6}>
                <FormControl fullWidth error={Boolean(errors.locGlAccount)}>
                  <Controller
                    name="locGlAccount"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        id="standard-locGlAccount-type"
                        type="text"
                        {...field}
                        label="GL Account"
                        variant="outlined"
                        color="secondary"
                        helperText={errors.locGlAccount ? errors.locGlAccount.message : ''}
                      />
                    )}
                  />
                </FormControl>
              </Grid>
              <Grid size={6}>
                <FormControl fullWidth error={Boolean(errors.locMeterId)}>
                  <InputLabel id="entity-select-label">Meter</InputLabel>
                  <Controller
                    name="locMeterId"
                    control={control}
                    render={({ field }) => (
                      <Select
                        labelId="locMeterId-select-label"
                        id="locMeterId-select"
                        {...field}
                        variant="outlined"
                        color="secondary"
                        label="Meter"
                      >
                        {entities.map((item) => (
                          <MenuItem key={item} value={item}>
                            {item}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                  <FormHelperText>{errors.locMeterId ? errors.locMeterId.message : ''}</FormHelperText>
                </FormControl>
              </Grid>
              <Grid size={6}>
                <FormControl fullWidth error={Boolean(errors.safetyTypeId)}>
                  <InputLabel id="entity-select-label">Safety</InputLabel>
                  <Controller
                    name="safetyTypeId"
                    control={control}
                    render={({ field }) => (
                      <Select
                        labelId="safetyTypeId-select-label"
                        id="safetyTypeId-select"
                        {...field}
                        variant="outlined"
                        color="secondary"
                        label="Safety"
                      >
                        {entities.map((item) => (
                          <MenuItem key={item} value={item}>
                            {item}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                  <FormHelperText>{errors.safetyTypeId ? errors.safetyTypeId.message : ''}</FormHelperText>
                </FormControl>
              </Grid>
              <Grid size={6}>
                <FormControl fullWidth error={Boolean(errors.typeId)}>
                  <InputLabel id="entity-select-label">Type</InputLabel>
                  <Controller
                    name="typeId"
                    control={control}
                    render={({ field }) => (
                      <Select labelId="typeId-select-label" id="typeId-select" {...field} variant="outlined" color="secondary" label="Type">
                        {entities.map((item) => (
                          <MenuItem key={item} value={item}>
                            {item}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                  <FormHelperText>{errors.typeId ? errors.typeId.message : ''}</FormHelperText>
                </FormControl>
              </Grid>
              <Grid size={6}>
                <FormControl fullWidth error={Boolean(errors.locStatusVal)}>
                  <InputLabel id="locStatusVal-select-label">Status</InputLabel>
                  <Controller
                    name="locStatusVal"
                    control={control}
                    render={({ field }) => (
                      <Select
                        labelId="locStatusVal-select-label"
                        id="locStatusVal-select"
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
                  <FormHelperText>{errors.locStatusVal ? errors.locStatusVal.message : ''}</FormHelperText>
                </FormControl>
              </Grid>
              <Grid size={6}>
                <FormControl fullWidth error={Boolean(errors.status)}>
                  <InputLabel id="status-select-label">Active/In-active</InputLabel>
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
                        label="Active/In-active"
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
                <FormControl fullWidth error={Boolean(errors.locAddress)}>
                  <Controller
                    name="locAddress"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        id="standard-locAddress-type"
                        type="text"
                        multiline
                        rows={4}
                        {...field}
                        label="Address"
                        variant="outlined"
                        color="secondary"
                        helperText={errors.locAddress ? errors.locAddress.message : ''}
                      />
                    )}
                  />
                </FormControl>
              </Grid>
              <Grid size={12}>
                <Stack direction={'row'} justifyContent={'flex-end'} gap={1}>
                  <Button variant="outlined" disabled={isPending} onClick={onCancel}>
                    Cancel
                  </Button>
                  <LoadButton variant="contained" disabled={isPending} isLoading={isPending} type="submit">
                    {editObject ? 'Save Location' : 'Add Location'}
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
