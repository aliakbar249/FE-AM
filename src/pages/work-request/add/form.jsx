import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

// @mui
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import InputLabel from '@mui/material/InputLabel';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid2';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { Autocomplete, ToggleButton, ToggleButtonGroup } from '@mui/material';

// @project
import LoadButton from 'components/load-button';
import useActiveAssets from 'hooks/data-hooks/useAssets';
import Show from 'components/utils/show';
import FormFieldSkeleton from 'components/form-fields/form-field-skeleton';
import useActiveLocations from 'hooks/data-hooks/useLocation';

// ============================|| Add Type ||============================ //

const validationSchema = Yup.object().shape({
  request_title: Yup.string().required('Title is required'),
  asset_id: Yup.string().nullable(), // optional
  loc_id: Yup.string().required('Location is required'),
  priority: Yup.string().oneOf(['none', 'L', 'M', 'H']).nullable(), // optional
  request_description: Yup.string().required('Description is required').min(20, 'Description must be at least 20 characters').max(255, 'Description must be at most 255 characters'),
});

const defaultValues = {
  request_title: '',
  asset_id: '',
  loc_id: '',
  priority: 'none',
  request_description: '',
};

const Form = ({ onSubmit, isPending, onCancel, id, assets = [], isAssetsPending = false }) => {
  const { data: locations, isPending: isLocationsLoading } = useActiveLocations();

  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: defaultValues,
    resolver: yupResolver(validationSchema)
  });

  const onSubmitHandler = (data) => {
    onSubmit(data);
  };

  return (
    <Stack component={'form'} noValidate onSubmit={handleSubmit(onSubmitHandler)}>
      <Grid container spacing={2}>
        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.request_title)}>
            <Controller
              name="request_title"
              control={control}
              render={({ field }) => (
                <TextField
                  size="small"
                  required
                  id="work-request-title"
                  type="text"
                  {...field}
                  label="Title"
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
            <FormHelperText>{errors.request_title ? errors.request_title.message : ''}</FormHelperText>
          </FormControl>
        </Grid>

        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.asset_id)}>
            <Controller
              name="asset_id"
              control={control}
              render={({ field }) => (
                <Autocomplete
                  id="asset-autocomplete"
                  options={assets || []}
                  getOptionLabel={(option) => option?.assetName || ''}
                  isOptionEqualToValue={(option, value) => option._id === value._id}
                  value={assets?.find((item) => item._id === field.value) || null}
                  onChange={(_, newValue) => field.onChange(newValue ? newValue._id : '')}
                  loading={isAssetsPending}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Asset Name"
                      variant="outlined"
                      color="secondary"
                      size="small"
                      error={Boolean(errors.asset_id)}
                      helperText={errors.asset_id ? errors.asset_id.message : ''}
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
                      maxHeight: 310,
                      overflowY: 'auto'
                    }
                  }}
                />
              )}
            />
            <FormHelperText>{errors.asset_id ? errors.asset_id.message : ''}</FormHelperText>
          </FormControl>
        </Grid>

        <Grid size={4}>
          <Show>
            <Show.When isTrue={isLocationsLoading}>
              <FormFieldSkeleton />
            </Show.When>
            <Show.Else>
              <FormControl fullWidth error={Boolean(errors.loc_id)} size="small">
                <Controller
                  name="loc_id"
                  control={control}
                  render={({ field }) => (
                    <Autocomplete
                      id="location-autocomplete"
                      options={locations}
                      getOptionLabel={(option) => option?.name || ''}
                      isOptionEqualToValue={(option, value) => option._id === value._id}
                      value={locations.find((item) => item._id === field.value) || null}
                      onChange={(_, newValue) => field.onChange(newValue ? newValue._id : '')}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Location *"
                          variant="outlined"
                          color="secondary"
                          size="small"
                          error={Boolean(errors.loc_id)}
                          helperText={errors.loc_id ? errors.loc_id.message : ''}
                          sx={{
                            '& .MuiInputBase-root': {
                              backgroundColor: '#EDF3F9',
                              borderRadius: 1,
                              boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)',
                              transition: 'box-shadow 0.3s ease'
                            },
                            '& .MuiOutlinedInput-root': {
                              borderColor: errors.loc_id ? '#d32f2f' : 'transparent'
                            }
                          }}
                        />
                      )}
                      ListboxProps={{
                        style: {
                          maxHeight: 310,
                          overflowY: 'auto'
                        }
                      }}
                    />
                  )}
                />
              </FormControl>
            </Show.Else>
          </Show>
        </Grid>

        <Grid size={12}>
          <InputLabel>Priority</InputLabel>
          <FormControl fullWidth>
            <Controller
              name="priority"
              control={control}
              defaultValue="none"
              render={({ field: { onChange, value } }) => (
                <ToggleButtonGroup
                  exclusive
                  aria-label="priority"
                  value={value}
                  onChange={(_, newValue) => onChange(newValue)}
                  fullWidth
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                    transition: 'box-shadow 0.3s ease'
                  }}
                >
                  <ToggleButton value="none" aria-label="none" disableRipple color="primary">
                    None
                  </ToggleButton>
                  <ToggleButton value="L" aria-label="low" disableRipple color="success">
                    Low
                  </ToggleButton>
                  <ToggleButton value="M" aria-label="medium" disableRipple color="warning">
                    Medium
                  </ToggleButton>
                  <ToggleButton value="H" aria-label="high" disableRipple color="error">
                    High
                  </ToggleButton>
                </ToggleButtonGroup>
              )}
            />
            <FormHelperText color="error.main">{errors.priority ? errors.priority.message : ''}</FormHelperText>
          </FormControl>
        </Grid>

        <Grid size={12}>
          <FormControl fullWidth error={Boolean(errors.request_description)}>
            <Controller
              name="request_description"
              control={control}
              render={({ field }) => (
                <TextField
                  id="request-description"
                  type="text"
                  multiline
                  rows={4}
                  {...field}
                  label="Description *"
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
            {errors.request_description && <FormHelperText sx={{ color: '#d32f2f', fontWeight: 500 }}>{errors.request_description.message}</FormHelperText>}
          </FormControl>
        </Grid>

        <Grid size={12}>
          <Stack direction={'row'} justifyContent={'flex-end'}>
            <Stack gap={1} direction={'row'}>
              <Button variant="outlined" disabled={isPending} onClick={onCancel}>
                Cancel
              </Button>
              <LoadButton variant="contained" disabled={isPending} isLoading={isPending} type="submit">
                {id ? 'Save Request' : 'Add Request'}
              </LoadButton>
            </Stack>
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
};

export default Form;
