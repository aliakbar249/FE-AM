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
    .notRequired()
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
  items: [{ itemId: '', quantity: 1 }]
};

const Form = ({ onSubmit, isPending, onCancel, editObject, assetImage, setAssetImage, assetAttachments, setAssetAttachments }) => {
  const { data: assets, isPending: isAssetsPending } = useActiveAssets();
  const { data: supplier, isPending: isSupplierPending } = useActiveSupplier();
  const { data: meters, isPending: isMeterLoading } = useActiveMeters();
  const { data: statuses, isPending: isStatusesLoading } = useActiveStatuses();
  const { data: locations, isPending: isLocationsLoading } = useActiveLocations();
  const { data: safetyList, isPending: isSafetyListLoading } = useActiveSafetyList();
  const { data: itemsList, isPending: isItemsLoading } = useItems();
  const spareParts = itemsList?.filter((item) => item.isSparePart) ?? [];

  const [openChildren, setOpenChildren] = useState({});

  const handleToggle = (id) => {
    setOpenChildren((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const defaultProps = { visible: false };
  const [sparepartModalProps, setSparepartModal] = useState(defaultProps);
  const handleOpenSpareParts = () => setSparepartModal({ visible: true });
  const handleCloseSpareParts = () => setSparepartModal({ visible: false });

  const getAssetEntityObjects = (list) => list?.filter((item) => item.entity === 'asset') ?? [];
  const assetStatuses = getAssetEntityObjects(statuses);

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    getValues,
    clearErrors,
    formState: { errors }
  } = useForm({
    defaultValues: defaultValues,
    resolver: yupResolver(validationSchema)
  });

  const { fields, append, remove, replace } = useFieldArray({
    control,
    name: 'items'
  });

  const handleCheckboxChange = (id) => {
    setValue('parentId', id);
  };

  const renderAssets = (items) =>
    items.map((item) => (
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
            <Checkbox checked={item._id === getValues('parentId')} onChange={() => handleCheckboxChange(item._id)} />
          </ListItemIcon>
          <ListItemText primary={item.assetName} />
        </MenuItem>
        {openChildren[item._id] && item.children.length > 0 && <div style={{ paddingLeft: '20px' }}>{renderAssets(item.children)}</div>}
      </div>
    ));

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
    }
  }, [editObject, setValue]);

  const handleDeleteAttachments = (index) => {
    setAssetAttachments((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };
  const handleDeleteSingleAttachment = () => setAssetImage(null);

  const getSelectedAssetName = (items, selectedId) => {
    for (const item of items) {
      if (item._id === selectedId) return item.assetName;
      if (item.children) {
        const found = getSelectedAssetName(item.children, selectedId);
        if (found) return found;
      }
    }
    return '';
  };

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
                  helperText={
                    errors.assetCode ? (
                      <span style={{ color: 'red' }}>{errors.assetCode.message}</span>
                    ) : ''
                  }
                                    onChange={(e) => {
                    // Remove spaces and convert to uppercase
                    const upperCasedValue = e.target.value.toUpperCase().replace(/\s/g, '');
                    field.onChange(upperCasedValue);
                  }}
                  value={field.value ? field.value.toUpperCase() : ''}
                  sx={{
                    backgroundColor: '#EDF3F9', // Apply background color here
                    borderRadius: 1
                  }}
                />
              )}
            />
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
                  helperText={
                    errors.assetName ? (
                      <span style={{ color: 'red' }}>{errors.assetName.message}</span>
                    ) : ''
                  }
                                    sx={{
                    backgroundColor: '#EDF3F9', // Apply background color here
                    borderRadius: 1
                  }}
                />
              )}
            />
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
                    backgroundColor: '#EDF3F9', // Apply background color here
                    borderRadius: 1
                  }}
                />
              )}
            />
          </FormControl>
        </Grid>
        <Grid size={4}>
          <Show>
            <Show.When isTrue={isSupplierPending}>
              <FormFieldSkeleton />
            </Show.When>
            <Show.Else>
              <FormControl fullWidth error={Boolean(errors.supplierId)} size="small">
                <InputLabel id="supplier-select-label">Supplier</InputLabel>
                <Controller
                  name="supplierId"
                  control={control}
                  render={({ field }) => (
                    <Select
                      labelId="supplier-select-label"
                      id="supplier-select"
                      {...field}
                      variant="outlined"
                      color="secondary"
                      label="Supplier"
                      sx={{
                        backgroundColor: '#EDF3F9',
                        borderRadius: 1,
                        '& .MuiSelect-select': {
                          backgroundColor: 'transparent',
                        },
                        '& .MuiInputBase-root': {
                          backgroundColor: '#EDF3F9',
                        },
                        '& .MuiInputLabel-root': {
                          backgroundColor: '#EDF3F9',
                          padding: '0 4px',
                        },
                      }}
                    >
                      {supplier.map((item) => (
                        <MenuItem key={item._id} value={item._id}>
                          {item.name}
                        </MenuItem>
                      ))}
                    </Select>
                  )}
                />
                <FormHelperText>{errors.supplierId ? errors.supplierId.message : ''}</FormHelperText>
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
                <InputLabel id="meter-select-label">Meters</InputLabel>
                <Controller
                  name="meterIds"
                  control={control}
                  render={({ field }) => (
                    <Select
                      multiple
                      input={<OutlinedInput label="Meters" />}
                      renderValue={(selected) => {
                        // Map selected IDs to their corresponding names
                        const selectedNames = selected.map((id) => {
                          const item = meters.find((meter) => meter._id === id);
                          return item ? item.name : '';
                        });
                        return selectedNames.join(', ');
                      }}
                      labelId="meter-select-label"
                      id="meter-select"
                      {...field}
                      variant="outlined"
                      color="secondary"
                      label="Meters"
                      sx={{
                        backgroundColor: '#EDF3F9',
                        borderRadius: 1,
                        '& .MuiSelect-select': {
                          backgroundColor: 'transparent',
                        },
                        '& .MuiInputBase-root': {
                          backgroundColor: '#EDF3F9',
                        },
                        '& .MuiInputLabel-root': {
                          backgroundColor: '#EDF3F9',
                          padding: '0 4px',
                        },
                      }}
                    >
                      {meters.map((item) => (
                        <MenuItem key={item._id} value={item._id}>
                          <Checkbox checked={meterIds.includes(item._id)} />
                          <ListItemText>{item.name}</ListItemText>
                        </MenuItem>
                      ))}
                    </Select>
                  )}
                />
                <FormHelperText>{errors.meterIds ? errors.meterIds.message : ''}</FormHelperText>
              </FormControl>
            </Show.Else>
          </Show>
        </Grid>
        <Grid size={4}>
          <Show>
            <Show.When isTrue={isStatusesLoading}>
              <FormFieldSkeleton />
            </Show.When>
            <Show.Else>
              <FormControl fullWidth error={Boolean(errors.statusId)} size="small">
                <InputLabel id="statusId-select-label">Status</InputLabel>
                <Controller
                  name="statusId"
                  control={control}
                  render={({ field }) => (
                    <Select
                      labelId="statusId-select-label"
                      id="statusId-select"
                      {...field}
                      variant="outlined"
                      color="secondary"
                      label="Status"
                      sx={{
                        backgroundColor: '#EDF3F9',
                        borderRadius: 1,
                        '& .MuiSelect-select': {
                          backgroundColor: 'transparent',
                        },
                        '& .MuiInputBase-root': {
                          backgroundColor: '#EDF3F9',
                        },
                        '& .MuiInputLabel-root': {
                          backgroundColor: '#EDF3F9',
                          padding: '0 4px',
                        },
                      }}
                    >
                      {assetStatuses.map((item) => (
                        <MenuItem key={item._id} value={item._id}>
                          {item.name}
                        </MenuItem>
                      ))}
                    </Select>
                  )}
                />
                <FormHelperText>{errors.statusId ? errors.statusId.message : ''}</FormHelperText>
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
              <FormControl fullWidth error={Boolean(errors.locId)} size="small">
                <InputLabel id="locId-select-label">Location</InputLabel>
                <Controller
                  name="locId"
                  control={control}
                  render={({ field }) => (
                    <Select labelId="locId-select-label" id="locId-select" {...field} variant="outlined" color="secondary" label="Location"
                    sx={{
                      backgroundColor: '#EDF3F9',
                      borderRadius: 1,
                      '& .MuiSelect-select': {
                        backgroundColor: 'transparent',
                      },
                      '& .MuiInputBase-root': {
                        backgroundColor: '#EDF3F9',
                      },
                      '& .MuiInputLabel-root': {
                        backgroundColor: '#EDF3F9',
                        padding: '0 4px',
                      },
                    }}>
                      {locations.map((item) => (
                        <MenuItem key={item._id} value={item._id}>
                          {item.name}
                        </MenuItem>
                      ))}
                    </Select>
                  )}
                />
                <FormHelperText>{errors.locId ? errors.locId.message : ''}</FormHelperText>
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
                <InputLabel id="entity-select-label">Safety</InputLabel>
                <Controller
                  name="safetyId"
                  control={control}
                  render={({ field }) => (
                    <Select
                      labelId="safetyId-select-label"
                      id="safetyId-select"
                      {...field}
                      variant="outlined"
                      color="secondary"
                      label="Safety"
                      sx={{
                        backgroundColor: '#EDF3F9',
                        borderRadius: 1,
                        '& .MuiSelect-select': {
                          backgroundColor: 'transparent',
                        },
                        '& .MuiInputBase-root': {
                          backgroundColor: '#EDF3F9',
                        },
                        '& .MuiInputLabel-root': {
                          backgroundColor: '#EDF3F9',
                          padding: '0 4px',
                        },
                      }}
                    >
                      {safetyList.map((item) => (
                        <MenuItem key={item._id} value={item._id}>
                          {item.name}
                        </MenuItem>
                      ))}
                    </Select>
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
                      sx={{
                        backgroundColor: '#EDF3F9',
                        borderRadius: 1,
                        '& .MuiSelect-select': {
                          backgroundColor: 'transparent',
                        },
                        '& .MuiInputBase-root': {
                          backgroundColor: '#EDF3F9',
                        },
                        '& .MuiInputLabel-root': {
                          backgroundColor: '#EDF3F9',
                          padding: '0 4px',
                        },
                      }}
                      renderValue={() => getSelectedAssetName(assets, getValues('parentId'))}
                    >
                      <MenuItem value="" sx={{ fontStyle: 'italic', color: 'text.secondary' }}>
                        No Parent
                      </MenuItem>
                      {renderAssets(assets)}
                    </Select>
                  )}
                />
                <FormHelperText>{errors.parentId ? errors.parentId.message : ''}</FormHelperText>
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
                    '& .MuiSelect-select': {
                      backgroundColor: 'transparent',
                    },
                    '& .MuiInputBase-root': {
                      backgroundColor: '#EDF3F9',
                    },
                    '& .MuiInputLabel-root': {
                      backgroundColor: '#EDF3F9',
                      padding: '0 4px',
                    },
                  }}
                />
              )}
            />
            <FormHelperText>{errors.status ? errors.status.message : ''}</FormHelperText>
          </StyledFormControl>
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
                    backgroundColor: '#EDF3F9', // Apply background color here
                    borderRadius: 1
                  }}
                />
              )}
            />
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
                backgroundColor: '#EDF3F9', // Apply background color here
                borderRadius: 1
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
                backgroundColor: '#EDF3F9', // Apply background color here
                borderRadius: 1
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
        <Grid size={8}>
          <FormControl fullWidth error={Boolean(errors.specification)} size="small">
            <ChipInputField size="small" id="standard-specification-type" name="specification" control={control} label="Specifications"
            sx={{
              backgroundColor: '#EDF3F9', // Apply background color here
              borderRadius: 1
            }} />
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
                          <InputLabel id={`item-select-label-${index}`}>Item</InputLabel>
                          <Controller
                            name={`items.${index}.itemId`}
                            control={control}
                            render={({ field }) => (
                              <Select
                                labelId={`item-select-label-${index}`}
                                id={`item-select-${index}`}
                                {...field}
                                variant="outlined"
                                color="secondary"
                                label="Item"
                                sx={{
                                  backgroundColor: '#EDF3F9', // Apply background color here
                                  borderRadius: 1
                                }}
                              >
                                {spareParts.map((item) => (
                                  <MenuItem key={item._id} value={item._id}>
                                    {item.name}
                                  </MenuItem>
                                ))}
                              </Select>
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
                            helperText={errors.items?.[index]?.quantity ? errors.items[index].quantity.message : ''}
                            sx={{
                              backgroundColor: '#EDF3F9', // Apply background color here
                              borderRadius: 1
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
              backgroundColor: '#EDF3F9', // Apply background color here
              borderRadius: 1
            }}
            fullWidth variant="outlined" startIcon={<IconPlus />} onClick={() => append({ itemId: '', quantity: 1 })}>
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
              >
                Cancel
              </Button>
              <Button variant="contained" onClick={checkingDuplicates}>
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
