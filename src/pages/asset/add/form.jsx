import React, { useState, useEffect } from 'react';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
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
import Switch from '@mui/material/Switch';
import ListItemIcon from '@mui/material/ListItemIcon';
import IconButton from '@mui/material/IconButton';
import ListItemText from '@mui/material/ListItemText';
import OutlinedInput from '@mui/material/OutlinedInput';
import Checkbox from '@mui/material/Checkbox';
import Box from '@mui/material/Box';
import FormControlLabel from '@mui/material/FormControlLabel';
import { Autocomplete } from '@mui/material';

// @project
import LoadButton from 'components/load-button';
import useActiveAssets from 'hooks/data-hooks/useAssets';
import Show from 'components/utils/show';
import FormFieldSkeleton from 'components/form-fields/form-field-skeleton';
import useActiveSupplier from 'hooks/data-hooks/useSuppliers';
import useActiveMeters from 'hooks/data-hooks/useMeter';
import useActiveStatuses from 'hooks/data-hooks/useStatus';
import useActiveLocations from 'hooks/data-hooks/useLocation';
import useActiveSafetyList from 'hooks/data-hooks/useSafety';
import ChipInputField from 'components/form-fields/chip-inputfield';
import { StyledFormControl } from 'components/form-fields/switch-textfield';
import Modal from 'components/mui/modal';
import DeepSingleSelect from 'components/mui/deep-single-select';
import useActiveTypes from 'hooks/data-hooks/useType';

// @icson
import { IconX, IconPlus } from '@tabler/icons-react';
import { IconChevronDown, IconChevronRight } from '@tabler/icons-react';
import { IconTrash } from '@tabler/icons-react';
import useItems from 'hooks/data-hooks/useItems';
import { toast } from 'sonner';

// ============================|| Add Type ||============================ //

const validationSchema = Yup.object().shape({
  parentId: Yup.string(),
  assetName: Yup.string().required('Name is required'),
  assetCode: Yup.string().required('Code is required'),
  statusId: Yup.string(),
  status: Yup.string().oneOf(['active', 'inActive']),
  locId: Yup.string(),
  meterIds: Yup.array().of(Yup.string()),
  assetGlAccount: Yup.string(),
  safetyId: Yup.string(),
  specification: Yup.array(),
  assetManufacturerName: Yup.string(),
  items: Yup.array()
    .of(
      Yup.object().shape({
        itemId: Yup.string().nullable(),
        quantity: Yup.number().nullable()
      })
    )
    .nullable()
    .notRequired(),
  criticality_score: Yup.number().min(0, 'Min is 0').max(5, 'Max is 5').notRequired().nullable(),
  rcm_strategy: Yup.string().oneOf(['none', 'RTF', 'PM', 'CBM']).notRequired(),
  health_score: Yup.number().min(0, 'Min is 0').max(100, 'Max is 100').notRequired().nullable(),
});

const defaultValues = {
  assetName: '',
  assetCode: '',
  statusId: '',
  parentId: '',
  supplierId: '',
  meterIds: [],
  locId: '',
  status: 'active',
  assetGlAccount: '',
  specification: [],
  assetManufacturerName: '',
  safetyId: '',
  items: [{ itemId: '', quantity: 1 }],
  criticality_score: '0.0',
  rcm_strategy: 'none',
  health_score: '0',
};

const Form = ({ onSubmit, isPending, onCancel, editObject, assetImage, setAssetImage, assetAttachments, setAssetAttachments }) => {
  const { data: assets, isPending: isAssetsPending } = useActiveAssets();
  const { data: supplier, isPending: isSupplierPending } = useActiveSupplier();
  const { data: meters, isPending: isMeterLoading } = useActiveMeters();
  const { data: statuses, isPending: isStatusesLoading } = useActiveStatuses();
  const { data: locations, isPending: isLocationsLoading } = useActiveLocations();
  const { data: safetyList, isPending: isSafetyListLoading } = useActiveSafetyList();
  const { data: itemsList, isPending: isItemsLoading } = useItems();
  const { data: types, isPending: isTypesLoading } = useActiveTypes();
  const spareParts = itemsList?.filter((item) => item.isSparePart) ?? [];

  const defaultProps = { visible: false };
  const [sparepartModalProps, setSparepartModal] = useState(defaultProps);
  const handleOpenSpareParts = () => setSparepartModal({ visible: true });
  const handleCloseSpareParts = () => setSparepartModal({ visible: false });

  const getAssetEntityObjects = (list) => list?.filter((item) => item.entity === 'asset') ?? [];
  const assetStatuses = getAssetEntityObjects(statuses);
  const assetTypes = types?.filter((item) => item.entity === 'asset') ?? [];

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    getValues,
    clearErrors,
    formState: { errors, touchedFields }
  } = useForm({
    defaultValues: defaultValues,
    resolver: yupResolver(validationSchema)
  });

  const { fields, append, remove, replace } = useFieldArray({
    control,
    name: 'items'
  });

  const meterIds = watch('meterIds');
  const items = watch('items');

  const checkingDuplicates = () => {
    const itemIds = items.map((item) => item.itemId);
    const hasDuplicates = itemIds.some((id, index) => itemIds.indexOf(id) !== index);
    itemIds.forEach((id, index) => id && clearErrors(`items.${index}.itemId`));

    if (hasDuplicates) {
      toast.error('Each item must be unique');
      return;
    }
    handleCloseSpareParts();
  };

  useEffect(() => {
    if (editObject) {
      setValue('assetName', editObject.name);
      setValue('assetCode', editObject.code);
      setValue('status', editObject.status);
      setValue('parentId', editObject.parentId);
      setValue('typeId', editObject.typeId || '');
      setValue('criticality_score', editObject.criticality_score ?? '');
      setValue('rcm_strategy', editObject.rcm_strategy ?? '');
      setValue('health_score', editObject.health_score ?? '');
    }
  }, [editObject, setValue]);

  const handleDeleteAttachments = (index) => {
    setAssetAttachments((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };
  const handleDeleteSingleAttachment = () => setAssetImage(null);

  const onSubmitHandler = (data) => {
    const filteredItems = data.items?.filter((item) => item.itemId.trim() !== '') ?? [];
    const payload = { ...data, items: filteredItems.length > 0 ? filteredItems : undefined };
    onSubmit(payload);
  };

  return (
    <Stack component={'form'} noValidate onSubmit={handleSubmit(onSubmitHandler)}>
      <Grid container spacing={2}>
        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.assetCode)}>
            <Controller
              name="assetCode"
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
                  onChange={(e) => {
                    // Remove spaces and convert to uppercase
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
            <FormHelperText>{errors.assetCode ? errors.assetCode.message : ''}</FormHelperText>
          </FormControl>
        </Grid>
        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.assetName)}>
            <Controller
              name="assetName"
              control={control}
              render={({ field }) => (
                <TextField
                  size="small"
                  required
                  id="standard-assetName-type"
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
            <FormHelperText>{errors.assetName ? errors.assetName.message : ''}</FormHelperText>
          </FormControl>
        </Grid>
        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.assetGlAccount)}>
            <Controller
              name="assetGlAccount"
              control={control}
              render={({ field }) => (
                <TextField
                  size="small"
                  id="standard-assetGlAccount-type"
                  type="text"
                  {...field}
                  label="GL Account"
                  variant="outlined"
                  color="secondary"
                  helperText={errors.assetGlAccount ? errors.assetGlAccount.message : ''}
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                    transition: 'box-shadow 0.3s ease'
                  }}
                />
              )}
            />
          </FormControl>
        </Grid>
        <Grid size={4}>
          <Show>
            <Show.When isTrue={isLocationsLoading}>
              <FormFieldSkeleton />
            </Show.When>
            <Show.Else>
              <FormControl fullWidth error={Boolean(errors.locId)} size="small">
                <Controller
                  name="locId"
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
                          label="Location"
                          variant="outlined"
                          color="secondary"
                          size="small"
                          error={Boolean(errors.locId)}
                          helperText={errors.locId ? errors.locId.message : ''}
                          sx={{
                            '& .MuiInputBase-root': {
                              backgroundColor: '#EDF3F9',
                              borderRadius: 1,
                              boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)',
                              transition: 'box-shadow 0.3s ease'
                            },
                            '& .MuiOutlinedInput-root': {
                              borderColor: errors.locId ? '#d32f2f' : 'transparent'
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
        <Grid size={4}>
          <StyledFormControl fullWidth variant="outlined" error={Boolean(errors.status)} size="small">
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
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                    transition: 'box-shadow 0.3s ease'
                  }}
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
              <FormControl fullWidth error={Boolean(errors.statusId)} size="small">
                <Controller
                  name="statusId"
                  control={control}
                  render={({ field }) => (
                    <Autocomplete
                      id="status-autocomplete"
                      options={assetStatuses}
                      getOptionLabel={(option) => option.name || ''}
                      isOptionEqualToValue={(option, value) => option._id === value._id}
                      value={assetStatuses.find((item) => item._id === field.value) || null}
                      onChange={(_, newValue) => field.onChange(newValue ? newValue._id : '')}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Status"
                          variant="outlined"
                          color="secondary"
                          size="small"
                          error={Boolean(errors.statusId)}
                          helperText={errors.statusId ? errors.statusId.message : ''}
                          sx={{
                            '& .MuiInputBase-root': {
                              backgroundColor: '#EDF3F9',
                              borderRadius: 1,
                              boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)',
                              transition: 'box-shadow 0.3s ease'
                            },
                            '& .MuiOutlinedInput-root': {
                              borderColor: errors.statusId ? '#d32f2f' : 'transparent'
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
                <FormHelperText>{errors.statusId ? errors.statusId.message : ''}</FormHelperText>
              </FormControl>
            </Show.Else>
          </Show>
        </Grid>
        <Grid size={4}>
          <Show>
            <Show.When isTrue={isSupplierPending}>
              <FormFieldSkeleton />
            </Show.When>
            <Show.Else>
              <FormControl fullWidth error={Boolean(errors.supplierId)} size="small">
                <Controller
                  name="supplierId"
                  control={control}
                  render={({ field }) => (
                    <Autocomplete
                      id="supplier-autocomplete"
                      options={supplier}
                      getOptionLabel={(option) => option?.name || ''}
                      isOptionEqualToValue={(option, value) => option._id === value._id}
                      value={supplier.find((item) => item._id === field.value) || null}
                      onChange={(_, newValue) => field.onChange(newValue ? newValue._id : '')}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Supplier"
                          variant="outlined"
                          color="secondary"
                          size="small"
                          error={Boolean(errors.supplierId)}
                          helperText={errors.supplierId ? errors.supplierId.message : ''}
                          sx={{
                            '& .MuiInputBase-root': {
                              backgroundColor: '#EDF3F9',
                              borderRadius: 1,
                              boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)',
                              transition: 'box-shadow 0.3s ease'
                            },
                            '& .MuiOutlinedInput-root': {
                              borderColor: errors.supplierId ? '#d32f2f' : 'transparent'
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
                <FormHelperText>{errors.supplierId ? errors.supplierId.message : ''}</FormHelperText>
              </FormControl>
            </Show.Else>
          </Show>
        </Grid>

        <Grid size={4}>
          <Show>
            <Show.When isTrue={isTypesLoading}>
              <FormFieldSkeleton />
            </Show.When>
            <Show.Else>
              <FormControl fullWidth error={Boolean(errors.typeId)} size="small">
                <Controller
                  name="typeId"
                  control={control}
                  render={({ field }) => (
                    <Autocomplete
                      id="type-autocomplete"
                      options={assetTypes}
                      getOptionLabel={(option) => option?.name || ''}
                      isOptionEqualToValue={(option, value) => option._id === value._id}
                      value={assetTypes.find((item) => item._id === field.value) || null}
                      onChange={(_, newValue) => field.onChange(newValue ? newValue._id : '')}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Type"
                          variant="outlined"
                          color="secondary"
                          size="small"
                          helperText={errors.typeId ? errors.typeId.message : ''}
                          sx={{
                            '& .MuiInputBase-root': {
                              backgroundColor: '#EDF3F9',
                              borderRadius: 1,
                              boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)',
                              transition: 'box-shadow 0.3s ease'
                            },
                            '& .MuiOutlinedInput-root': {
                              borderColor: errors.typeId ? '#d32f2f' : 'transparent'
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
                <FormHelperText>{errors.typeId ? errors.typeId.message : ''}</FormHelperText>
              </FormControl>
            </Show.Else>
          </Show>
        </Grid>
        <Grid size={4}>
          <Show>
            <Show.When isTrue={isSafetyListLoading}>
              <FormFieldSkeleton />
            </Show.When>
            <Show.Else>
              <FormControl fullWidth error={Boolean(errors.safetyId)} size="small">
                <Controller
                  name="safetyId"
                  control={control}
                  render={({ field }) => (
                    <Autocomplete
                      id="safety-autocomplete"
                      options={safetyList}
                      getOptionLabel={(option) => option?.name || ''}
                      isOptionEqualToValue={(option, value) => option._id === value._id}
                      value={safetyList.find((item) => item._id === field.value) || null}
                      onChange={(_, newValue) => field.onChange(newValue ? newValue._id : '')}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Safety"
                          variant="outlined"
                          color="secondary"
                          size="small"
                          error={Boolean(errors.safetyId)}
                          helperText={errors.safetyId ? errors.safetyId.message : ''}
                          sx={{
                            '& .MuiInputBase-root': {
                              backgroundColor: '#EDF3F9',
                              borderRadius: 1,
                              boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)',
                              transition: 'box-shadow 0.3s ease'
                            },
                            '& .MuiOutlinedInput-root': {
                              borderColor: errors.safetyId ? '#d32f2f' : 'transparent'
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
                <FormHelperText>{errors.safetyId ? errors.safetyId.message : ''}</FormHelperText>
              </FormControl>
            </Show.Else>
          </Show>
        </Grid>
        <Grid size={4}>
          <Show>
            <Show.When isTrue={isAssetsPending}>
              <FormFieldSkeleton />
            </Show.When>
            <Show.Else>
              <FormControl fullWidth error={Boolean(errors.parentId)} size="small">
                <Controller
                  name="parentId"
                  control={control}
                  render={({ field }) => (
                    <DeepSingleSelect
                      buttonProps={{
                        children: 'Parent',
                        startIcon: null
                      }}
                      loading={isAssetsPending}
                      autoCompleteProps={{
                        options: assets || [],
                        value: field.value,
                        onChange: (_, newValue) => field.onChange(newValue?._id || ''),
                        getOptionLabel: (option) => option?.assetName || '',
                        isOptionEqualToValue: (option, value) => option._id === value
                      }}
                    />
                  )}
                />
                <FormHelperText>{errors.parentId ? errors.parentId.message : ''}</FormHelperText>
              </FormControl>
            </Show.Else>
          </Show>
        </Grid>
        <Grid size={4}>
          <Show>
            <Show.When isTrue={isMeterLoading}>
              <FormFieldSkeleton />
            </Show.When>
            <Show.Else>
              <FormControl fullWidth error={Boolean(errors.meterIds)} size="small">
                <Controller
                  name="meterIds"
                  control={control}
                  render={({ field }) => (
                    <Autocomplete
                      id="meter-autocomplete"
                      multiple
                      options={meters}
                      getOptionLabel={(option) => option?.name || ''}
                      isOptionEqualToValue={(option, value) => option._id === value._id}
                      value={meters.filter((item) => field.value.includes(item._id))}
                      onChange={(_, newValue) => field.onChange(newValue.map((item) => item._id))}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Meters"
                          variant="outlined"
                          color="secondary"
                          size="small"
                          error={Boolean(errors.meterIds)}
                          helperText={errors.meterIds ? errors.meterIds.message : ''}
                          sx={{
                            '& .MuiInputBase-root': {
                              backgroundColor: '#EDF3F9',
                              borderRadius: 1,
                              boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)',
                              transition: 'box-shadow 0.3s ease'
                            },
                            '& .MuiOutlinedInput-root': {
                              borderColor: errors.meterIds ? '#d32f2f' : 'transparent'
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
                <FormHelperText>{errors.meterIds ? errors.meterIds.message : ''}</FormHelperText>
              </FormControl>
            </Show.Else>
          </Show>
        </Grid>
        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.assetManufacturerName)}>
            <Controller
              name="assetManufacturerName"
              control={control}
              render={({ field }) => (
                <TextField
                  size="small"
                  id="standard-assetManufacturerName-type"
                  type="text"
                  {...field}
                  label="Manufacturer Name"
                  variant="outlined"
                  color="secondary"
                  helperText={errors.assetManufacturerName ? errors.assetManufacturerName.message : ''}
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                    transition: 'box-shadow 0.3s ease'
                  }}
                />
              )}
            />
          </FormControl>
        </Grid>
        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.criticality_score && touchedFields.criticality_score)} size="small">
            <Controller
              name="criticality_score"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Criticality Score"
                  type="number"
                  size="small"
                  inputProps={{ step: 0.1, min: 0, max: 5 }}
                  variant="outlined"
                  color="secondary"
                  onChange={(e) => {
                    const value = e.target.value === '' ? undefined : parseFloat(e.target.value);
                    field.onChange(value);
                  }}
                  value={field.value ?? ''}
                  sx={{ backgroundColor: '#EDF3F9', borderRadius: 1, boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', transition: 'box-shadow 0.3s ease' }}
                />
              )}
            />
            <FormHelperText>{errors.criticality_score && touchedFields.criticality_score ? errors.criticality_score.message : ''}</FormHelperText>
          </FormControl>
        </Grid>
        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.rcm_strategy && touchedFields.rcm_strategy)} size="small">
            <Controller
              name="rcm_strategy"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  label="RCM Strategy"
                  size="small"
                  variant="outlined"
                  color="secondary"
                  sx={{ backgroundColor: '#EDF3F9', borderRadius: 1, boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', transition: 'box-shadow 0.3s ease' }}
                >
                  <MenuItem value="none">None</MenuItem>
                  <MenuItem value="RTF">RTF</MenuItem>
                  <MenuItem value="PM">PM</MenuItem>
                  <MenuItem value="CBM">CBM</MenuItem>
                </TextField>
              )}
            />
            <FormHelperText>{errors.rcm_strategy && touchedFields.rcm_strategy ? errors.rcm_strategy.message : ''}</FormHelperText>
          </FormControl>
        </Grid>
        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.health_score && touchedFields.health_score)} size="small">
            <Controller
              name="health_score"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Health Score"
                  type="number"
                  size="small"
                  inputProps={{ step: 10, min: 0, max: 100 }}
                  variant="outlined"
                  color="secondary"
                  onChange={(e) => {
                    const value = e.target.value === '' ? undefined : parseFloat(e.target.value);
                    field.onChange(value);
                  }}
                  value={field.value ?? ''}
                  sx={{ backgroundColor: '#EDF3F9', borderRadius: 1, boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', transition: 'box-shadow 0.3s ease' }}
                />
              )}
            />
            <FormHelperText>{errors.health_score && touchedFields.health_score ? errors.health_score.message : ''}</FormHelperText>
          </FormControl>
        </Grid>
        <Grid size={4}>
          <FormControl fullWidth>
            <TextField
              size="small"
              id="assetImage-display"
              label="Upload Image"
              variant="outlined"
              value={assetImage ? assetImage.name : ''}
              InputProps={{
                endAdornment: (
                  <Button variant="contained" component="label" size="small" color="secondary">
                    Browse
                    <input
                      type="file"
                      hidden
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        setAssetImage(file);
                      }}
                    />
                  </Button>
                )
              }}
              sx={{
                backgroundColor: '#EDF3F9',
                borderRadius: 1,
                boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                transition: 'box-shadow 0.3s ease'
              }}
            />
            {/* Display image preview */}
            {assetImage && (
              <Box sx={{ borderRadius: 1, overflow: 'hidden', border: 1, width: '100px', mt: 1, position: 'relative' }}>
                <img src={URL.createObjectURL(assetImage)} alt="Preview" style={{ maxWidth: '100%', objectFit: 'contain' }} />
                <IconButton
                  size="small"
                  color="error"
                  onClick={() => handleDeleteSingleAttachment()}
                  sx={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    bgcolor: 'error.main',
                    color: 'common.white',
                    '&:hover': {
                      bgcolor: 'error.dark'
                    }
                  }}
                >
                  <IconX size={10} />
                </IconButton>
              </Box>
            )}
          </FormControl>
        </Grid>
        <Grid size={4}>
          <FormControl fullWidth>
            <TextField
              size="small"
              id="assetAttachments-display"
              label="Upload Attachments"
              variant="outlined"
              value={assetAttachments.length ? `${assetAttachments.length} files selected` : ''}
              InputProps={{
                endAdornment: (
                  <Button variant="contained" component="label" size="small" color="secondary">
                    Browse
                    <input
                      type="file"
                      hidden
                      accept="image/*"
                      multiple
                      onChange={(e) => {
                        const files = Array.from(e.target.files); // Get selected files as an array
                        setAssetAttachments((prevFiles) => [...prevFiles, ...files]); // Append new files to existing ones
                      }}
                    />
                  </Button>
                )
              }}
              sx={{
                backgroundColor: '#EDF3F9',
                borderRadius: 1,
                boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                transition: 'box-shadow 0.3s ease'
              }}
            />

            {/* Display selected files with the option to delete */}
            {assetAttachments.length > 0 && (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 1 }}>
                {assetAttachments.map((file, index) => (
                  <Box key={index} sx={{ borderRadius: 1, overflow: 'hidden', border: 1, width: '100px', position: 'relative' }}>
                    {/* Image preview */}
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`Attachment ${index + 1}`}
                      style={{ maxWidth: '100%', objectFit: 'contain' }}
                    />
                    {/* Delete button */}
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleDeleteAttachments(index)}
                      sx={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        bgcolor: 'error.main',
                        color: 'common.white',
                        '&:hover': {
                          bgcolor: 'error.dark'
                        }
                      }}
                    >
                      <IconX size={10} />
                    </IconButton>
                  </Box>
                ))}
              </Box>
            )}
          </FormControl>
        </Grid>
        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.specification)} size="small">
            <ChipInputField
              size="small"
              id="standard-specification-type"
              name="specification"
              control={control}
              label="Specifications"
              sx={{
                backgroundColor: '#EDF3F9',
                borderRadius: 1,
                boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                transition: 'box-shadow 0.3s ease'
              }}
            />
            <FormHelperText>{errors.specification ? errors.specification.message : ''}</FormHelperText>
          </FormControl>
        </Grid>

        <Grid size={12}>
          <Stack direction={'row'} justifyContent={'space-between'}>
            <Button startIcon={<IconPlus />} onClick={handleOpenSpareParts}>
              {'Associate Spare Parts'}
            </Button>
            <Stack gap={1} direction={'row'}>
              <Button variant="outlined" disabled={isPending} onClick={onCancel}>
                Cancel
              </Button>
              <LoadButton variant="contained" disabled={isPending} isLoading={isPending} type="submit">
                {editObject ? 'Save Asset' : 'Add Asset'}
              </LoadButton>
            </Stack>
          </Stack>
        </Grid>
      </Grid>

      <Modal open={sparepartModalProps.visible} heading={'Associate Spare Parts'} onClose={handleCloseSpareParts}>
        <Grid container spacing={2}>
          {fields.map((item, index) => (
            <Grid size={12} key={item.id}>
              <Box width={'100%'}>
                <Grid container spacing={2}>
                  <Grid size={5.5}>
                    <Show>
                      <Show.When isTrue={isItemsLoading}>
                        <FormFieldSkeleton />
                      </Show.When>
                      <Show.Else>
                        <FormControl fullWidth error={Boolean(errors.items?.[index]?.itemId)}>
                          <Controller
                            name={`items.${index}.itemId`}
                            control={control}
                            render={({ field }) => (
                              <Autocomplete
                                id={`item-autocomplete-${index}`}
                                options={spareParts}
                                getOptionLabel={(option) => option?.name || ''}
                                isOptionEqualToValue={(option, value) => option._id === value._id}
                                value={spareParts.find((item) => item._id === field.value) || null}
                                onChange={(_, newValue) => field.onChange(newValue ? newValue._id : '')}
                                renderInput={(params) => (
                                  <TextField
                                    {...params}
                                    label="Item"
                                    variant="outlined"
                                    color="secondary"
                                    size="small"
                                    error={Boolean(errors.items?.[index]?.itemId)}
                                    sx={{
                                      '& .MuiInputBase-root': {
                                        backgroundColor: '#EDF3F9',
                                        borderRadius: 1,
                                        boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)',
                                        transition: 'box-shadow 0.3s ease'
                                      },
                                      '& .MuiOutlinedInput-root': {
                                        borderColor: errors.items?.[index]?.itemId ? '#d32f2f' : 'transparent'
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
                          {/* <FormHelperText>{errors.items?.[index]?.itemId ? errors.items[index].itemId.message : ''}</FormHelperText> */}
                        </FormControl>
                      </Show.Else>
                    </Show>
                  </Grid>
                  <Grid size={5.5}>
                    <FormControl fullWidth error={Boolean(errors.items?.[index]?.quantity)}>
                      <Controller
                        name={`items.${index}.quantity`}
                        control={control}
                        render={({ field }) => (
                          <TextField
                            id={`quantity-${index}`}
                            type="number"
                            {...field}
                            label="Quantity"
                            variant="outlined"
                            color="secondary"
                            size="small"
                            helperText={errors.items?.[index]?.quantity ? errors.items[index].quantity.message : ''}
                            sx={{
                              backgroundColor: '#EDF3F9',
                              borderRadius: 1,
                              boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                              transition: 'box-shadow 0.3s ease'
                            }}
                          />
                        )}
                      />
                    </FormControl>
                  </Grid>
                  <Grid size={1} display={'flex'} alignItems={'center'}>
                    <Button variant="outlined" color="error" disabled={items.length <= 1} onClick={() => remove(index)}>
                      <IconTrash />
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </Grid>
          ))}
          <Grid size={12}>
            <Button
              sx={{
                backgroundColor: '#EDF3F9',
                borderRadius: 1,
                boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                transition: 'box-shadow 0.3s ease'
              }}
              fullWidth
              variant="outlined"
              startIcon={<IconPlus />}
              onClick={() => append({ itemId: '', quantity: 1 })}
            >
              Add Item
            </Button>
          </Grid>
          <Grid size={12}>
            <Stack direction={'row'} justifyContent={'flex-end'} gap={1}>
              <Button
                variant="outlined"
                onClick={() => {
                  replace([{ itemId: '', quantity: 1 }]);
                  handleCloseSpareParts();
                }}
                sx={{ padding: '2px 8px', minHeight: '28px', lineHeight: 1 }}
              >
                Cancel
              </Button>

              <Button variant="contained" onClick={checkingDuplicates} sx={{ padding: '2px 10px', minHeight: '28px', lineHeight: 1 }}>
                Save
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </Modal>
    </Stack>
  );
};

export default Form;
