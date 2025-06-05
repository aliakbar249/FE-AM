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
import { Autocomplete, ToggleButton, ToggleButtonGroup } from '@mui/material';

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
  requestTitle: Yup.string(),
  assetNameR: Yup.string().required('Please type the asset Name'),
  priority: Yup.string()
    .oneOf(['none', 'L', 'M', 'H'], 'priority must be one of the following values: none, Low, Medium, High')
    .required('Priority is required'),
  // requestedBy: Yup.string().required('Please provide your')
  // requestDate
  locId: Yup.string(),

  requestDescription: Yup.string().required('Please provide some discription'),

  parentId: Yup.string(),
  assetName: Yup.string().required('Name is required'),
  assetCode: Yup.string().required('Code is required'),
  statusId: Yup.string(),
  status: Yup.string().oneOf(['active', 'inActive']),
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
  requestTitle: '',
  assetNameR: '',
  priority: 'none',
  locId: '',

  // assetName: '',
  assetName: '',
  assetCode: '',
  statusId: '',
  parentId: '',
  supplierId: '',
  meterIds: [],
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
          <FormControl fullWidth error={Boolean(errors.requestTitle)}>
            <Controller
              name="requestTitle"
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
            <FormHelperText>{errors.requestTitle ? errors.requestTitle.message : ''}</FormHelperText>
          </FormControl>
        </Grid>

        <Grid size={4}>
          <FormControl fullWidth error={Boolean(errors.assetNameR)}>
            <Controller
              name="assetNameR"
              control={control}
              render={({ field }) => (
                <TextField
                  size="small"
                  required
                  id="asset-name-for-request"
                  type="text"
                  {...field}
                  label="Asset Name"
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
            <FormHelperText>{errors.assetNameR ? errors.assetNameR.message : ''}</FormHelperText>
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
                  <FormControl fullWidth error={Boolean(errors.requestDescription)}>
                    <Controller
                      name="requestDescription"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          id="request-description"
                          type="text"
                          multiline
                          rows={4}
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
                    {errors.requestDescription && <FormHelperText sx={{ color: '#d32f2f', fontWeight: 500 }}>{errors.requestDescription.message}</FormHelperText>}
                  </FormControl>
                </Grid>

        <Grid size={12}>
          <Stack direction={'row'} justifyContent={'flex-end'}>
            <Stack gap={1} direction={'row'}>
              <Button variant="outlined" disabled={isPending} onClick={onCancel}>
                Cancel
              </Button>
              <LoadButton variant="contained" disabled={isPending} isLoading={isPending} type="submit">
                {editObject ? 'Save Request' : 'Add Request'}
              </LoadButton>
            </Stack>
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
};

export default Form;
