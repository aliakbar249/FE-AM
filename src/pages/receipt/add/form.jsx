import React from 'react';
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
import { Autocomplete } from '@mui/material';

// @project
import LoadButton from 'components/load-button';
import useItems from 'hooks/data-hooks/useItems';
import Show from 'components/utils/show';
import FormFieldSkeleton from 'components/form-fields/form-field-skeleton';
import useStore from 'hooks/data-hooks/useStore';

// @icon
import { IconPlus, IconTrash } from '@tabler/icons-react';
import { Box } from '@mui/material';

const validationSchema = Yup.object().shape({
  storeId: Yup.string().required('Store is required'),
  status: Yup.string().oneOf(['active', 'inActive']).required('Status is required'),
  items: Yup.array()
    .of(
      Yup.object().shape({
        itemId: Yup.string()
          .required('Item is required')
          .test('unique-item', 'Each item must be unique', function (itemId) {
            const items = this.parent; // Access the parent items array
            if (!Array.isArray(items)) return true; // Guard clause

            const itemIds = items.map((item) => item.itemId); // Get itemIds from the array
            return itemIds.indexOf(itemId) === itemIds.lastIndexOf(itemId); // Check for uniqueness
          }),
        quantity: Yup.number().min(1, 'Quantity must be at least 1').required('Quantity is required')
      })
    )
    .required('At least one item is required')
});

const defaultValues = { storeId: '', status: 'active', items: [{ itemId: '', quantity: 1 }] };

const Form = ({ onSubmit, isPending, onCancel, editObject }) => {
  const { data: itemsList, isPending: isItemsLoading } = useItems();
  const { data: storesList, isPending: isStoresLoading } = useStore();
  const {
    control,
    handleSubmit,
    setError,
    formState: { errors }
  } = useForm({
    defaultValues,
    resolver: yupResolver(validationSchema)
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items'
  });

  React.useEffect(() => {
    if (editObject) {
      // Handle pre-filling form with editObject data
      // Adjust as per your editObject structure
    }
  }, [editObject]);

  const onFormSubmit = (data) => {
    // Check for a specific condition to trigger a manual error
    const itemIds = data.items.map((item) => item.itemId);
    const hasDuplicates = itemIds.some((id, index) => itemIds.indexOf(id) !== index);

    if (hasDuplicates) {
      // Manually trigger the error for the itemId field
      itemIds.forEach((id, index) => {
        if (itemIds.indexOf(id) !== index) {
          setError(`items.${index}.itemId`, {
            type: 'manual',
            message: 'Each item must be unique'
          });
        }
      });
      return; // Prevent form submission
    }

    // If no duplicates, proceed with the normal submission
    onSubmit(data);
  };
  return (
    <Stack component={'form'} noValidate onSubmit={handleSubmit(onFormSubmit)}>
      <Grid container spacing={2}>
        <Grid size={6}>
          <Show>
            <Show.When isTrue={isStoresLoading}>
              <FormFieldSkeleton />
            </Show.When>
            <Show.Else>
              <FormControl fullWidth error={Boolean(errors.storeId)} required>
                <Controller
                  name="storeId"
                  control={control}
                  render={({ field }) => (
                    <Autocomplete
                      id="store-autocomplete"
                      options={storesList}
                      getOptionLabel={(option) => option?.name || ''}
                      isOptionEqualToValue={(option, value) => option._id === value._id}
                      value={storesList.find((item) => item._id === field.value) || null}
                      onChange={(_, newValue) => field.onChange(newValue ? newValue._id : '')}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Store"
                          variant="outlined"
                          color="secondary"
                          size="small"
                          required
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
                <FormHelperText>{errors.storeId ? errors.storeId.message : ''}</FormHelperText>
              </FormControl>
            </Show.Else>
          </Show>
        </Grid>
        <Grid size={6}>
          <FormControl fullWidth error={Boolean(errors.status)} required>
            <InputLabel id="status-select-label">Status</InputLabel>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <Select
                  size="small"
                  required
                  labelId="status-select-label"
                  id="status-select"
                  {...field}
                  variant="outlined"
                  color="secondary"
                  label="Status"
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                    transition: 'box-shadow 0.3s ease'
                  }}
                >
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inActive">Inactive</MenuItem>
                </Select>
              )}
            />
            <FormHelperText>{errors.status ? errors.status.message : ''}</FormHelperText>
          </FormControl>
        </Grid>
        {fields.map((item, index) => (
          <Box size={12} key={item.id} width={'100%'}>
            <Grid container spacing={2}>
              <Grid size={5.5}>
                <Show>
                  <Show.When isTrue={isItemsLoading}>
                    <FormFieldSkeleton />
                  </Show.When>
                  <Show.Else>
                    <FormControl fullWidth error={Boolean(errors.items?.[index]?.itemId)} required>
                      <Controller
                        name={`items.${index}.itemId`}
                        control={control}
                        render={({ field }) => (
                          <Autocomplete
                            id={`item-autocomplete-${index}`}
                            options={itemsList}
                            getOptionLabel={(option) => option?.name || ''}
                            isOptionEqualToValue={(option, value) => option._id === value._id}
                            value={itemsList.find((itm) => itm._id === field.value) || null}
                            onChange={(_, newValue) => field.onChange(newValue ? newValue._id : '')}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                label="Item"
                                variant="outlined"
                                color="secondary"
                                size="small"
                                required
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
                      <FormHelperText>{errors.items?.[index]?.itemId ? errors.items[index].itemId.message : ''}</FormHelperText>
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
                      size="small"
                        id={`quantity-${index}`}
                        type="number"
                        {...field}
                        label="Quantity"
                        variant="outlined"
                        color="secondary"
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
                <Button variant="outlined" color="error" disabled={fields.length <= 1} onClick={() => remove(index)}>
                  <IconTrash />
                </Button>
              </Grid>
            </Grid>
          </Box>
        ))}

        <Grid size={12}>
          <Button sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                    transition: 'box-shadow 0.3s ease'
                  }}
                  size="small"
        fullWidth variant="outlined" startIcon={<IconPlus />} onClick={() => append({ itemId: '', quantity: 1 })}>
            Add Item
          </Button>
        </Grid>

        <Grid size={12}>
          <Stack direction={'row'} justifyContent={'flex-end'} gap={1}>
            <Button variant="outlined" disabled={isPending} onClick={onCancel}>
              Cancel
            </Button>
            <LoadButton variant="contained" disabled={isPending} isLoading={isPending} type="submit">
              {editObject ? 'Save Receipt' : 'Create Receipt'}
            </LoadButton>
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
};

export default Form;
