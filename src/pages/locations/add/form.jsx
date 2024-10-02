import React, { useState } from 'react';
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
import IconButton from '@mui/material/IconButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Checkbox from '@mui/material/Checkbox';
import { FormControlLabel, Switch } from '@mui/material';

// @project
import LoadButton from 'components/load-button';
import useActiveMeters from 'hooks/data-hooks/useMeter';
import Show from 'components/utils/show';
import FormFieldSkeleton from 'components/form-fields/form-field-skeleton';
import useActiveSafetyList from 'hooks/data-hooks/useSafety';
import useActiveTypes from 'hooks/data-hooks/useType';
import useActiveLocations from 'hooks/data-hooks/useLocation';
import useActiveStatuses from 'hooks/data-hooks/useStatus';
import { StyledFormControl } from 'components/form-fields/switch-textfield';

// @icons
import { IconChevronDown, IconChevronRight } from '@tabler/icons-react';
// ============================|| Add Type ||============================ //

const validationSchema = Yup.object().shape({
  parentId: Yup.string(),
  name: Yup.string().required('Name is required'),
  code: Yup.string().required('Code is required'),
  status: Yup.string().oneOf(['active', 'inActive']).required('Status is required'),
  locGlAccount: Yup.string(),
  locMeterId: Yup.string(),
  safetyTypeId: Yup.string().required('Safety is required'),
  typeId: Yup.string().required('Type is required'),
  locStatusVal: Yup.string().required('Location status is required'),
  locAddress: Yup.string().required('Address is required')
});

const defaultValues = {
  name: '',
  code: '',
  status: 'active',
  locMeterId: '',
  safetyTypeId: '',
  locGlAccount: '',
  typeId: '',
  locStatusVal: '',
  parentId: '',
  locAddress: ''
};

const Form = ({ onSubmit, isPending, onCancel, editObject, children }) => {
  const { data: meters, isPending: isMeterLoading } = useActiveMeters();
  const { data: safetyList, isPending: isSafetyListLoading } = useActiveSafetyList();
  const { data: types, isPending: isTypesLoading } = useActiveTypes();
  const { data: locations, isPending: isLocationsLoading } = useActiveLocations();
  const { data: statuses, isPending: isStatusesLoading } = useActiveStatuses();

  // complex dropdown
  const [openChildren, setOpenChildren] = useState({});

  const handleToggle = (id) => {
    setOpenChildren((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const getLocationEntityObjects = (list) => {
    if (!list) return list;
    return list.filter((item) => item.entity === 'location');
  };
  const locationTypes = getLocationEntityObjects(types);
  const locationStatuses = getLocationEntityObjects(statuses);
  const {
    control,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors }
  } = useForm({
    defaultValues: defaultValues,
    resolver: yupResolver(validationSchema)
  });

  const handleCheckboxChange = (id) => {
    setValue('parentId', id);
  };

  const renderLocations = (items) => {
    return items.map((item) => (
      <div key={item._id}>
        <MenuItem>
          <Show.When isTrue={item.children && item.children.length > 0}>
            <IconButton
              onClick={(e) => {
                e.stopPropagation();
                handleToggle(item._id);
              }}
            >
              {openChildren[item._id] ? <IconChevronDown /> : <IconChevronRight />}
            </IconButton>
          </Show.When>
          <ListItemIcon>
            <Checkbox
              checked={item._id === getValues('parentId')}
              onChange={() => handleCheckboxChange(item._id)} // Handle checkbox change
            />
          </ListItemIcon>
          <ListItemText primary={item.name} />
        </MenuItem>
        {openChildren[item._id] && item.children.length > 0 && <div style={{ paddingLeft: '20px' }}>{renderLocations(item.children)}</div>}
      </div>
    ));
  };
  // Function to get the name of the selected asset
  const getSelectedLocationName = (items, selectedId) => {
    for (const item of items) {
      if (item._id === selectedId) {
        return item.name; // Return the name if ID matches
      }
      if (item.children) {
        const found = getSelectedLocationName(item.children, selectedId); // Search in children
        if (found) {
          return found; // Return if found in children
        }
      }
    }
    return ''; // Return empty string if not found
  };
  React.useEffect(() => {
    if (editObject) {
      setValue('name', editObject.name);
      setValue('code', editObject.code);
      setValue('status', editObject.status);
      setValue('entity', editObject.entity);
    }
  }, [editObject, setValue]);

  return (
    <Stack component={'form'} noValidate onSubmit={handleSubmit(onSubmit)} height={'100vh'}>
      {children}
      <Stack p={2} alignItems={'center'} justifyContent={'center'} height={'100%'} sx={{ zIndex: 10 }}>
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
                <Show>
                  <Show.When isTrue={isMeterLoading}>
                    <FormFieldSkeleton />
                  </Show.When>
                  <Show.Else>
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
                            {meters.map((item) => (
                              <MenuItem key={item._id} value={item._id}>
                                {item.name}
                              </MenuItem>
                            ))}
                          </Select>
                        )}
                      />
                      <FormHelperText>{errors.locMeterId ? errors.locMeterId.message : ''}</FormHelperText>
                    </FormControl>
                  </Show.Else>
                </Show>
              </Grid>
              <Grid size={6}>
                <Show>
                  <Show.When isTrue={isSafetyListLoading}>
                    <FormFieldSkeleton />
                  </Show.When>
                  <Show.Else>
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
                            {safetyList.map((item) => (
                              <MenuItem key={item._id} value={item._id}>
                                {item.name}
                              </MenuItem>
                            ))}
                          </Select>
                        )}
                      />
                      <FormHelperText>{errors.safetyTypeId ? errors.safetyTypeId.message : ''}</FormHelperText>
                    </FormControl>
                  </Show.Else>
                </Show>
              </Grid>
              <Grid size={6}>
                <Show>
                  <Show.When isTrue={isTypesLoading}>
                    <FormFieldSkeleton />
                  </Show.When>
                  <Show.Else>
                    <FormControl fullWidth error={Boolean(errors.typeId)} required>
                      <InputLabel id="entity-select-label">Type</InputLabel>
                      <Controller
                        name="typeId"
                        control={control}
                        rules={{ required: true }}
                        render={({ field }) => (
                          <Select
                            labelId="typeId-select-label"
                            id="typeId-select"
                            {...field}
                            variant="outlined"
                            color="secondary"
                            label="Type"
                            required
                          >
                            {locationTypes.map((item) => (
                              <MenuItem key={item._id} value={item._id}>
                                {item.name}
                              </MenuItem>
                            ))}
                          </Select>
                        )}
                      />
                      <FormHelperText>{errors.typeId ? errors.typeId.message : ''}</FormHelperText>
                    </FormControl>
                  </Show.Else>
                </Show>
              </Grid>
              <Grid size={4}>
                <StyledFormControl fullWidth variant="outlined" error={Boolean(errors.status)}>
                  <Controller
                    name={'status'}
                    control={control}
                    render={({ field: { value, onChange } }) => (
                      <FormControlLabel
                        control={
                          <Switch
                            checked={value === 'active'}
                            onChange={(event) => onChange(event.target.checked ? 'active' : 'inActive')}
                            color="primary"
                          />
                        }
                        label={'isActive'}
                        labelPlacement="start"
                      />
                    )}
                  />
                  <FormHelperText>{errors.status ? errors.status.message : ''}</FormHelperText>
                </StyledFormControl>
              </Grid>
              <Grid size={4}>
                <Show>
                  <Show.When isTrue={isStatusesLoading}>
                    <FormFieldSkeleton />
                  </Show.When>
                  <Show.Else>
                    <FormControl fullWidth error={Boolean(errors.locStatusVal)} required>
                      <InputLabel id="locStatusVal-select-label">Status</InputLabel>
                      <Controller
                        name="locStatusVal"
                        control={control}
                        rules={{ required: true }}
                        render={({ field }) => (
                          <Select
                            labelId="locStatusVal-select-label"
                            id="locStatusVal-select"
                            {...field}
                            variant="outlined"
                            color="secondary"
                            label="Status"
                            required
                          >
                            {locationStatuses.map((item) => (
                              <MenuItem key={item._id} value={item.name}>
                                {item.name}
                              </MenuItem>
                            ))}
                          </Select>
                        )}
                      />
                      <FormHelperText>{errors.locStatusVal ? errors.locStatusVal.message : ''}</FormHelperText>
                    </FormControl>
                  </Show.Else>
                </Show>
              </Grid>
              <Grid size={4}>
                <Show>
                  <Show.When isTrue={isLocationsLoading}>
                    <FormFieldSkeleton />
                  </Show.When>
                  <Show.Else>
                    <FormControl fullWidth error={Boolean(errors.parentId)}>
                      <InputLabel id="parentId-select-label">Parent</InputLabel>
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
                            value={getValues('parentId') || ''}
                            onChange={(event) => {
                              const newValue = event.target.value;
                              setValue('parentId', newValue);
                              handleCheckboxChange(newValue);
                            }}
                            renderValue={() => getSelectedLocationName(locations, getValues('parentId'))}
                          >
                            <MenuItem value="" sx={{ fontStyle: 'italic', color: 'text.secondary' }}>
                              No Parent
                            </MenuItem>
                            {renderLocations(locations)}
                          </Select>
                        )}
                      />
                      <FormHelperText>{errors.parentId ? errors.parentId.message : ''}</FormHelperText>
                    </FormControl>
                  </Show.Else>
                </Show>
              </Grid>
              <Grid size={12}>
                <FormControl fullWidth error={Boolean(errors.locAddress)}>
                  <Controller
                    name="locAddress"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        error={Boolean(errors.locAddress)}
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
