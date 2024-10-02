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
import { StyledFormControl } from 'components/form-fields/switch-textfield';
import { FormControlLabel, Switch } from '@mui/material';
import Show from 'components/utils/show';

// ============================|| Add Type ||============================ //

const validationSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  code: Yup.string().required('Code is required'),
  status: Yup.string().oneOf(['active', 'inActive']).required('Status is required'),
  description: Yup.string().required('Description is required'),
  specification: Yup.string().max(200).required('Specification is required'),
  modelName: Yup.string().required('Model Name is required'),
  itemGlAccount: Yup.string().required('GL Account is required'),
  orderUnitId: Yup.string().when('isServiceItem', {
    is: false,
    then: () => Yup.string().required('Purchasing Unit Id is required'),
    otherwise: () => Yup.string().notRequired()
  }),
  issuedUnitId: Yup.string().when('isServiceItem', {
    is: false,
    then: () => Yup.string().required('Issue Unit Id is required'),
    otherwise: () => Yup.string().notRequired()
  }),
  isSparePart: Yup.boolean().when('isServiceItem', {
    is: false,
    then: () => Yup.boolean().required('Spare Part status is required'),
    otherwise: () => Yup.boolean().notRequired()
  }),
  isServiceItem: Yup.boolean().default(false)
});

const defaultValues = {
  name: '',
  code: '',
  status: 'active',
  description: '',
  orderUnitId: '',
  issuedUnitId: '',
  specification: '',
  modelName: '',
  itemGlAccount: '',
  isSparePart: false,
  isServiceItem: false
};

const Form = ({ onSubmit, isPending, onCancel, editObject, children }) => {
  const { data: units, isPending: isUnitPending } = useActiveUnits();
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
    resetField,
    watch
  } = useForm({
    defaultValues: defaultValues,
    resolver: yupResolver(validationSchema)
  });

  React.useEffect(() => {
    if (editObject) {
      setValue('name', editObject.name);
      setValue('code', editObject.code);
      setValue('status', editObject.status);
      setValue('description', editObject.description);
      setValue('specification', editObject.specification);
      setValue('modelName', editObject.modelName);
      setValue('itemGlAccount', editObject.itemGlAccount);
      setValue('isSparePart', editObject.isSparePart);
      setValue('isServiceItem', editObject.isServiceItem);
    }
  }, [editObject, setValue]);

  React.useEffect(() => {
    if (!isUnitPending && editObject) {
      setValue('orderUnitId', editObject.orderUnitId);
      setValue('issuedUnitId', editObject.issuedUnitId);
    }
  }, [isUnitPending, editObject, setValue]);

  const isServiceItem = watch('isServiceItem');
  // Reset fields and validation when isServiceItem changes
  React.useEffect(() => {
    if (isServiceItem) {
      resetField('orderUnitId');
      resetField('issuedUnitId');
    }
  }, [isServiceItem, resetField]);
  return (
    <Stack component={'form'} noValidate onSubmit={handleSubmit(onSubmit)}>
      {children}
      <Stack p={2} alignItems={'center'} justifyContent={'center'} height={'calc(100vh - 40px)'}>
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
                <StyledFormControl fullWidth variant="outlined" error={Boolean(errors.isServiceItem)}>
                  <Controller
                    name={'isServiceItem'}
                    control={control}
                    render={({ field: { value, onChange } }) => (
                      <FormControlLabel
                        control={<Switch checked={value} onChange={onChange} color="primary" />}
                        label={'isServiceItem'}
                        labelPlacement="start"
                      />
                    )}
                  />
                  <FormHelperText>{errors.isServiceItem ? errors.isServiceItem.message : ''}</FormHelperText>
                </StyledFormControl>
              </Grid>
              <Show.When isTrue={!isServiceItem}>
                <Grid size={6}>
                  <StyledFormControl fullWidth variant="outlined" error={Boolean(errors.isSparePart)}>
                    <Controller
                      name={'isSparePart'}
                      control={control}
                      render={({ field: { value, onChange } }) => (
                        <FormControlLabel
                          control={<Switch checked={value} onChange={onChange} color="primary" />}
                          label={'isSparePart'}
                          labelPlacement="start"
                        />
                      )}
                    />
                    <FormHelperText>{errors.isSparePart ? errors.isSparePart.message : ''}</FormHelperText>
                  </StyledFormControl>
                </Grid>
              </Show.When>
              <Show.When isTrue={!isServiceItem}>
                <Grid size={6}>
                  <FormControl fullWidth error={Boolean(errors.orderUnitId)}>
                    <InputLabel id="status-select-label">Purchasing Unit</InputLabel>
                    <Controller
                      name="orderUnitId"
                      control={control}
                      render={({ field }) => (
                        <Select
                          labelId="orderUnitId-select-label"
                          id="orderUnitId-select"
                          {...field}
                          variant="outlined"
                          color="secondary"
                          label="Purchasing Unit"
                        >
                          {units?.map((unit) => (
                            <MenuItem key={unit._id} value={unit._id}>
                              {unit.name} ({unit.code})
                            </MenuItem>
                          ))}
                        </Select>
                      )}
                    />
                    <FormHelperText>{errors.orderUnitId ? errors.orderUnitId.message : ''}</FormHelperText>
                  </FormControl>
                </Grid>
              </Show.When>
              <Show.When isTrue={!isServiceItem}>
                <Grid size={6}>
                  <FormControl fullWidth error={Boolean(errors.issuedUnitId)}>
                    <InputLabel id="status-select-label">Issue Unit</InputLabel>
                    <Controller
                      name="issuedUnitId"
                      control={control}
                      render={({ field }) => (
                        <Select
                          labelId="issuedUnitId-select-label"
                          id="issuedUnitId-select"
                          {...field}
                          variant="outlined"
                          color="secondary"
                          label="Issue Unit"
                        >
                          {units?.map((unit) => (
                            <MenuItem key={unit._id} value={unit._id}>
                              {unit.name} ({unit.code})
                            </MenuItem>
                          ))}
                        </Select>
                      )}
                    />
                    <FormHelperText>{errors.issuedUnitId ? errors.issuedUnitId.message : ''}</FormHelperText>
                  </FormControl>
                </Grid>
              </Show.When>
              <Grid size={6}>
                <FormControl fullWidth error={Boolean(errors.description)}>
                  <Controller
                    name="description"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        id="standard-description-type"
                        type="text"
                        {...field}
                        label="Description"
                        variant="outlined"
                        color="secondary"
                        helperText={errors.description ? errors.description.message : ''}
                      />
                    )}
                  />
                </FormControl>
              </Grid>
              <Grid size={6}>
                <FormControl fullWidth error={Boolean(errors.modelName)}>
                  <Controller
                    name="modelName"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        required
                        error={Boolean(errors.modelName)}
                        id="standard-modelName-type"
                        type="text"
                        {...field}
                        label="Model Name"
                        variant="outlined"
                        color="secondary"
                        helperText={errors.modelName ? errors.modelName.message : ''}
                      />
                    )}
                  />
                </FormControl>
              </Grid>
              <Grid size={isServiceItem ? 6 : 12}>
                <FormControl fullWidth error={Boolean(errors.itemGlAccount)}>
                  <Controller
                    name="itemGlAccount"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        id="standard-itemGlAccount-type"
                        type="text"
                        {...field}
                        label="GL Account"
                        variant="outlined"
                        color="secondary"
                        helperText={errors.itemGlAccount ? errors.itemGlAccount.message : ''}
                      />
                    )}
                  />
                </FormControl>
              </Grid>
              <Grid size={12}>
                <FormControl fullWidth error={Boolean(errors.specification)}>
                  <Controller
                    name="specification"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        id="standard-specification-type"
                        type="text"
                        multiline
                        rows={6}
                        {...field}
                        label="Specification"
                        variant="outlined"
                        color="secondary"
                        helperText={errors.specification ? errors.specification.message : ''}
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
                    {editObject ? 'Save Item' : 'Create Item'}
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
