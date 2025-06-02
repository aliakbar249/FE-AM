import React from 'react';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  Stack,
  Stepper,
  Step,
  StepLabel,
  Box,
  TextField,
  Button,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Autocomplete
} from '@mui/material';
import { IconTrash, IconPlus } from '@tabler/icons-react';
import Grid from '@mui/material/Grid2';
import ChipInputField from 'components/form-fields/chip-inputfield';
import useActiveUsers from 'hooks/data-hooks/useUsers';
import FormFieldSkeleton from 'components/form-fields/form-field-skeleton';
import Show from 'components/utils/show';
import useItems from 'hooks/data-hooks/useItems';
// import LoadButton from 'components/load-button';

const defaultValues = {
  jp_title: '',
  items: [{ item_id: '', request_qty: 0 }],
  assignees: [{ user_id: '', alloted_assignee_hours: 0.0 }],
  procedures: []
};

const validationSchema = yup.object({
  jp_title: yup.string().required('Job title is required'),
  items: yup.array().of(
    yup.object().shape({
      item_id: yup.string().notRequired(),
      request_qty: yup.number().typeError('Request quantity must be a number').notRequired()
    })
  ),
  assignees: yup.array().of(
    yup.object({
      user_id: yup.string().required('User is required'),
      alloted_assignee_hours: yup.number().typeError('Hours must be a number').min(0.1, 'Hours must be at least 0.1')
    })
  ),
  procedures: yup.array().of(yup.string().required('Task is required')).min(1, 'At least one task is required')
});

const steps = ['Setup', 'Assignee(s)', 'Task(s)'];

const JobPlanPage = ({ onSubmit, onCancel, isPending, editObject }) => {
  const { data: users, isPending: isUsersLoading } = useActiveUsers();
  const { data: itemsList, isPending: isItemsLoading } = useItems();

  const {
    control,
    handleSubmit,
    formState: { errors },
    clearErrors,
    watch,
    trigger
  } = useForm({
    defaultValues: editObject || defaultValues,
    resolver: yupResolver(validationSchema),
    mode: 'onChange'
  });

  const { fields: usersFields, append: appendUsers, remove: removeUsers } = useFieldArray({ control, name: 'assignees' });
  const assigneeListValue = watch('assignees');

  const itemsListValue = watch('items');

  const { fields: items, append, remove } = useFieldArray({ control, name: 'items' });

  const [activeStep, setActiveStep] = React.useState(0);
  const isLastStep = activeStep === steps.length - 1;

  const handleNext = async () => {
    const currentStepFields = getCurrentStepFields(activeStep);
    const isValid = await trigger(currentStepFields);

    if (isValid) {
      setActiveStep((prev) => prev + 1);
      clearErrors();
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const getCurrentStepFields = (step) => {
    switch (step) {
      case 0:
        return ['jp_title', 'items'];
      case 1:
        return ['assignees'];
      case 2:
        return ['procedures'];
      default:
        return [];
    }
  };

  return (
    <Card sx={{ mt: 4, boxShadow: 'none' }}>
      <CardContent>
        <Stack component="form" noValidate onSubmit={handleSubmit(onSubmit)}>
          <Stack direction="row" justifyContent="center" p={2}>
            <Box sx={{ width: '100%' }}>
              <Stepper activeStep={activeStep}>
                {steps.map((label) => (
                  <Step key={label}>
                    <StepLabel>{label}</StepLabel>
                  </Step>
                ))}
              </Stepper>
            </Box>
          </Stack>

          {activeStep === 0 && (
            <Stack spacing={2} p={2}>
              <FormControl fullWidth error={Boolean(errors.jp_title)} size="small">
  <Controller
    name="jp_title"
    control={control}
    render={({ field }) => (
      <TextField
      size="small"
        {...field}
        label="Job Title"
        error={!!errors.jp_title}
        helperText={''} // We will use FormHelperText for error
        fullWidth
        sx={{
          backgroundColor: '#EDF3F9',
          borderRadius: 1,
          boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
          transition: 'box-shadow 0.3s ease'
        }}
      />
    )}
  />
  {errors.jp_title && (
    <FormHelperText sx={{ color: '#d32f2f', fontWeight: 500 }}>
      {errors.jp_title.message}
    </FormHelperText>
  )}
</FormControl>

              <Box width={'100%'}>
                <Grid container spacing={2}>
                  {items.map((item, index) => (
                    <Grid size={12} key={item.id}>
                      <Box width={'100%'}>
                        <Grid container spacing={2}>
                          <Grid size={5.5}>
                            <Show>
                              <Show.When isTrue={isItemsLoading}>
                                <FormFieldSkeleton />
                              </Show.When>
                              <Show.Else>
                                <FormControl fullWidth error={Boolean(errors.items?.[index]?.item_id)} size="small">
                                  <Controller
                                    name={`items.${index}.item_id`}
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
                                  <FormHelperText>
                                    {errors.items?.[index]?.item_id ? errors.items[index].item_id.message : ''}
                                  </FormHelperText>
                                </FormControl>
                              </Show.Else>
                            </Show>
                          </Grid>
                          <Grid size={5.5}>
                            <FormControl fullWidth error={Boolean(errors.items?.[index]?.request_qty)}>
                              <Controller
                                name={`items.${index}.request_qty`}
                                control={control}
                                render={({ field }) => {
                                  const selectedItem = watch(`items.${index}.item_id`);
                                  return (
                                    <TextField
                                      size="small"
                                      id={`quantity-${index}`}
                                      type="number"
                                      {...field}
                                      label="Required Quantity"
                                      variant="outlined"
                                      color="secondary"
                                      disabled={!selectedItem}
                                      helperText={errors.items?.[index]?.request_qty ? errors.items[index].request_qty.message : ''}
                                      sx={{
                                        backgroundColor: '#EDF3F9',
                                        borderRadius: 1,
                                        boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                                        transition: 'box-shadow 0.3s ease'
                                      }}
                                    />
                                  );
                                }}
                              />
                            </FormControl>
                          </Grid>
                          <Grid size={1} display={'flex'} alignItems={'center'}>
                            <Button variant="outlined" color="error" disabled={itemsListValue.length <= 1} onClick={() => remove(index)}>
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
                  size="small"
                      variant="outlined"
                      fullWidth
                      startIcon={<IconPlus />}
                      onClick={() =>
                        append({
                          item_id: '',
                          request_qty: 0
                        })
                      }
                    >
                      Add More
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </Stack>
          )}

          {activeStep === 1 && (
            <Box width={'100%'}>
              <Grid container spacing={2}>
                {usersFields.map((item, index) => (
                  <Grid size={12} key={item.id}>
                    <Box width={'100%'}>
                      <Grid container spacing={2}>
                        <Grid size={5.5}>
                          <FormControl fullWidth error={Boolean(errors.assignees?.[index]?.user_id)} required size="small">
                            <Controller
                              name={`assignees.${index}.user_id`}
                              control={control}
                              render={({ field }) => (
                                <Autocomplete
                                  id={`user-autocomplete-${index}`}
                                  options={users}
                                  getOptionLabel={(option) => option?.userName || ''}
                                  isOptionEqualToValue={(option, value) => option._id === value._id}
                                  value={users.find((u) => u._id === field.value) || null}
                                  onChange={(_, newValue) => field.onChange(newValue ? newValue._id : '')}
                                  renderInput={(params) => (
                                    <TextField
                                      {...params}
                                      label="User"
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
                            <FormHelperText>{errors.assignees?.[index]?.user_id?.message || ''}</FormHelperText>
                          </FormControl>
                        </Grid>
                        <Grid size={5.5}>
                          <FormControl fullWidth error={Boolean(errors.assignees?.[index]?.alloted_assignee_hours)} size="small">
  <Controller
    name={`assignees.${index}.alloted_assignee_hours`}
    control={control}
    render={({ field }) => (
      <TextField
        size="small"
        slotProps={{ htmlInput: { step: 0.1, min: 0.0 } }}
        id={`quantity-${index}`}
        type="number"
        {...field}
        required
        label="Hours"
        variant="outlined"
        color="secondary"
        onKeyDown={(e) => {
          if (e.key === '-' || (e.key === 'ArrowDown' && e.target.value <= 0)) {
            e.preventDefault();
          }
        }}
        onChange={(e) => {
          const value = parseFloat(e.target.value);
          if (value < 0) {
            field.onChange(0);
          } else {
            field.onChange(value);
          }
        }}
        helperText={''} // We will handle the error separately
        sx={{
          backgroundColor: '#EDF3F9',
          borderRadius: 1,
          boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
          transition: 'box-shadow 0.3s ease'
        }}
      />
    )}
  />
  {errors.assignees?.[index]?.alloted_assignee_hours && (
    <FormHelperText sx={{ color: '#d32f2f', fontWeight: 500 }}>
      {errors.assignees[index].alloted_assignee_hours.message}
    </FormHelperText>
  )}
</FormControl>

                        </Grid>
                        <Grid size={1} display={'flex'} alignItems={'center'}>
                          <Button
                            variant="outlined"
                            color="error"
                            disabled={assigneeListValue.length <= 1}
                            onClick={() => removeUsers(index)}
                          >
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
                size="small"
                    variant="outlined"
                    fullWidth
                    startIcon={<IconPlus />}
                    onClick={() =>
                      appendUsers({
                        user_id: '',
                        alloted_assignee_hours: 0
                      })
                    }
                  >
                    Add More
                  </Button>
                </Grid>
              </Grid>
            </Box>
          )}

          {activeStep === 2 && (
            <Box width={'100%'}>
              <Grid container>
                <Grid size={12}>
                  <FormControl fullWidth error={Boolean(errors.procedures)}>
                    <ChipInputField size="small" id="standard-procedures-type" name="procedures" control={control} label="Tasks"
                    sx={{
                      backgroundColor: '#EDF3F9',
                      borderRadius: 1,
                      boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                      transition: 'box-shadow 0.3s ease'
                    }}
                     />
                    <FormHelperText>{errors.procedures ? errors.procedures.message : ''}</FormHelperText>
                  </FormControl>
                </Grid>
              </Grid>
            </Box>
          )}

          <Stack direction="row" spacing={2} justifyContent="flex-end" p={2}>
            {activeStep > 0 && <Button onClick={handleBack}>Back</Button>}
            <Button variant="contained" onClick={isLastStep ? handleSubmit(onSubmit) : handleNext}>
              {isLastStep ? 'Create Job Plan' : 'Next'}
            </Button>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};
export default JobPlanPage;
