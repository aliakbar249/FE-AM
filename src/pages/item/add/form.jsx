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

const Form = ({ onSubmit, isPending, onCancel, editObject }) => {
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
      <Grid container spacing={2}>
        <Grid size={6}>
        <FormControl fullWidth error={Boolean(errors.code)} size="small">
  <Controller
    name="code"
    control={control}
    render={({ field }) => (
      <TextField
  required
  error={Boolean(errors.code)}
  id="standard-code-type"
  type="text"
  {...field}
  label="Code"
  variant="outlined"
  size="small"  // <-- Add this line inside TextField
  color="secondary"
  sx={{
    backgroundColor: '#EDF3F9',
    borderRadius: 1,
    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', 
    transition: 'box-shadow 0.3s ease',
    '& .MuiInputBase-input': {
      padding: '8.5px 14px', // Fine-tune padding to control the height
    }
  }}
  onChange={(e) => {
    const upperCasedValue = e.target.value.toUpperCase().replace(/\s/g, '');
    field.onChange(upperCasedValue);
  }}
  value={field.value ? field.value.toUpperCase() : ''}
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
        <Grid size={6}>
        <FormControl fullWidth error={Boolean(errors.name)} size="small">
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
      size="small" // <-- Add size small here
      color="secondary"
      sx={{
        backgroundColor: '#EDF3F9',
        borderRadius: 1,
        boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
        transition: 'box-shadow 0.3s ease',
        '& .MuiInputBase-input': {
          padding: '8.5px 14px', // Match the small input size
        }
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
        <Grid size={6}>
  <StyledFormControl fullWidth variant="outlined" error={Boolean(errors.isServiceItem)}>
    <Controller
      name="isServiceItem"
      control={control}
      render={({ field: { value, onChange } }) => (
        <FormControlLabel
          control={
            <Switch
              checked={value}
              onChange={onChange}
              color="primary"
              size="small" // <-- Make Switch smaller
            />
          }
          label="isServiceItem"
          labelPlacement="start"
          sx={{
            backgroundColor: '#EDF3F9',
            borderRadius: 1,
            boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', 
            minHeight: '40px', // <-- IMPORTANT: Match TextField small height
            pl: 1.5, 
            py: 0, // no extra vertical padding
            display: 'flex',
            alignItems: 'center',
          }}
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
      name="isSparePart"
      control={control}
      render={({ field: { value, onChange } }) => (
        <FormControlLabel
          control={
            <Switch
              checked={value}
              onChange={onChange}
              color="primary"
              size="small" // <-- Smaller switch
            />
          }
          label="isSparePart"
          labelPlacement="start"
          sx={{
            backgroundColor: '#EDF3F9',
            borderRadius: 1,
            boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)',
            minHeight: '40px', // <-- Same small field height
            pl: 1.5,
            py: 0,
            display: 'flex',
            alignItems: 'center',
          }}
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
              <Controller
                name="orderUnitId"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    id="order-unit-autocomplete"
                    options={units || []}
                    getOptionLabel={(option) => option?.name ? `${option.name} (${option.code})` : ''}
                    isOptionEqualToValue={(option, value) => option._id === value._id}
                    value={units?.find((item) => item._id === field.value) || null}
                    onChange={(_, newValue) => field.onChange(newValue ? newValue._id : '')}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Purchasing Unit"
                        variant="outlined"
                        color="secondary"
                        size="small"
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
              <FormHelperText>{errors.orderUnitId ? errors.orderUnitId.message : ''}</FormHelperText>
            </FormControl>
          </Grid>
        </Show.When>
        <Show.When isTrue={!isServiceItem}>
          <Grid size={6}>
            <FormControl fullWidth error={Boolean(errors.issuedUnitId)}>
              <Controller
                name="issuedUnitId"
                control={control}
                render={({ field }) => (
                  <Autocomplete
                    id="issue-unit-autocomplete"
                    options={units || []}
                    getOptionLabel={(option) => option?.name ? `${option.name} (${option.code})` : ''}
                    isOptionEqualToValue={(option, value) => option._id === value._id}
                    value={units?.find((item) => item._id === field.value) || null}
                    onChange={(_, newValue) => field.onChange(newValue ? newValue._id : '')}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Issue Unit"
                        variant="outlined"
                        color="secondary"
                        size="small"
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
              <FormHelperText>{errors.issuedUnitId ? errors.issuedUnitId.message : ''}</FormHelperText>
            </FormControl>
          </Grid>
        </Show.When>
        <Grid size={6}>
        <FormControl fullWidth error={Boolean(errors.description)} size="small">
  <Controller
    name="description"
    control={control}
    render={({ field }) => (
      <TextField
      size="small"
        id="standard-description-type"
        type="text"
        {...field}
        label="Description"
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
  {errors.description && (
    <FormHelperText sx={{ color: '#d32f2f', fontWeight: 500 }}>
      {errors.description.message}
    </FormHelperText>
  )}
</FormControl>

        </Grid>
        <Grid size={6}>
        <FormControl fullWidth error={Boolean(errors.modelName)} size="small">
  <Controller
    name="modelName"
    control={control}
    render={({ field }) => (
      <TextField
      size="small"
        required
        error={Boolean(errors.modelName)}
        id="standard-modelName-type"
        type="text"
        {...field}
        label="Model Name"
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
  {errors.modelName && (
    <FormHelperText sx={{ color: '#d32f2f', fontWeight: 500 }}>
      {errors.modelName.message}
    </FormHelperText>
  )}
</FormControl>

        </Grid>
        <Grid size={isServiceItem ? 6 : 12}>
        <FormControl fullWidth error={Boolean(errors.itemGlAccount)} size="small">
  <Controller
    name="itemGlAccount"
    control={control}
    render={({ field }) => (
      <TextField
      size="small"
        id="standard-itemGlAccount-type"
        type="text"
        {...field}
        label="GL Account"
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
  {errors.itemGlAccount && (
    <FormHelperText sx={{ color: '#d32f2f', fontWeight: 500 }}>
      {errors.itemGlAccount.message}
    </FormHelperText>
  )}
</FormControl>

        </Grid>
        <Grid size={12}>
        <FormControl fullWidth error={Boolean(errors.specification)} size="small">
  <Controller
    name="specification"
    control={control}
    render={({ field }) => (
      <TextField
      size="small"
        id="standard-specification-type"
        type="text"
        multiline
        rows={6}
        {...field}
        label="Specification"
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
  {errors.specification && (
    <FormHelperText sx={{ color: '#d32f2f', fontWeight: 500 }}>
      {errors.specification.message}
    </FormHelperText>
  )}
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
    </Stack>
  );
};

export default Form;
