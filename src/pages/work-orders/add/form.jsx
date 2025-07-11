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
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Box from '@mui/material/Box';
import ListSubheader from '@mui/material/ListSubheader';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import ToggleButton from '@mui/material/ToggleButton';

// @project
import LoadButton from 'components/load-button';
import useActiveSafetyList from 'hooks/data-hooks/useSafety';
import Show from 'components/utils/show';
import FormFieldSkeleton from 'components/form-fields/form-field-skeleton';
import useActiveLocations from 'hooks/data-hooks/useLocation';
import useActiveAssets from 'hooks/data-hooks/useAssets';
import useActiveUsers from 'hooks/data-hooks/useUsers';
import useJobPlans from 'hooks/data-hooks/useJobPlan';
import useActiveWorkRequests from 'hooks/data-hooks/useWorkRequests';

// @icons
import { IconTrash, IconPlus } from '@tabler/icons-react';
import useItems from 'hooks/data-hooks/useItems';
import ChipInputField from 'components/form-fields/chip-inputfield';
import DatePicker from 'components/mui/date-picker';
import moment from 'moment';
import { Autocomplete, Divider, Typography } from '@mui/material';

// ============================|| Add Type ||============================ //
const validationSchema = Yup.object().shape({
  title: Yup.string().required('Title is required'),
  jp_id: Yup.string(),
  due_date: Yup.date().required('Due date is required'),
  workorder_no: Yup.string().required('Work Order is required'),
  safety_precaution: Yup.string().nullable(),
  asset_or_location_id: Yup.string().required('Asset or Location is required'),
  priority: Yup.string()
    .oneOf(['none', 'L', 'M', 'H'], 'priority must be one of the following values: none, Low, Medium, High')
    .required('Priority is required'),
  work_request_id: Yup.string(),
  // asset_downtime: Yup.number()
  //   .typeError('Must be a number')
  //   .positive('Must be a positive number')
  //   .min(0, 'Downtime must be at least 0.0')
  //   .test('is-decimal', 'Must be a valid decimal value', (value) => (value ? /^\d+(\.\d{1,2})?$/.test(value) : true)),
  assignee: Yup.array().of(
    Yup.object().shape({
      user_id: Yup.string(),
      alloted_assignee_hours: Yup.number()
      // .typeError('Hours must be a number')
      // .min(0.1, 'Hours must be at least 0.1')
      // .required('Hours are required')
    })
  )
  // .min(1, 'At least one assignee is required'),
  // items: Yup.array()
  //   .of(
  //     Yup.object().shape({
  //       item_id: Yup.string().notRequired(),
  //       request_qty: Yup.number()
  //         .typeError('Request quantity must be a number')
  //         .when('item_id', {
  //           is: (val) => val && val !== '',
  //           then: (schema) => schema.required('Request quantity is required').min(1, 'Request quantity must be at least 1'),
  //           otherwise: (schema) => schema.notRequired()
  //         })
  //     })
  //   )
  //   .default([]),
  // task_detail: Yup.array().of(Yup.string().required('Task is required')).min(1, 'At least one task is required')
});

const defaultValues = {
  title: '',
  jp_id: '',
  due_date: moment(),
  workorder_no: '',
  safety_precaution: '',
  asset_or_location_id: '',
  asset_downtime: '0.0',
  priority: 'none',
  assignee: [
    {
      user_id: '',
      alloted_assignee_hours: 0.0
    }
  ],
  // items: [],
  status: 'active',
  work_request_id: ''
  // task_detail: []
};

const Form = ({ onSubmit, isPending, editObject }) => {
  const { data: safetyList, isPending: isSafetyListLoading } = useActiveSafetyList();
  const { data: locations, isPending: isLocationsLoading } = useActiveLocations();
  const { data: assets, isPending: isAssetsPending } = useActiveAssets();
  const { data: jobplans, isPending: isJobplansPending } = useJobPlans();
  const { data: users, isPending: isUsersLoading } = useActiveUsers();
  const { data: itemsList, isPending: isItemsLoading } = useItems();
  const { data: workRequests, isPending: isWorkRequestsPending } = useActiveWorkRequests();

  const {
    control,
    handleSubmit,
    formState: { errors },
    clearErrors,
    watch,
    trigger,
    setError
  } = useForm({
    defaultValues: defaultValues,
    resolver: yupResolver(validationSchema)
  });

  const [activeStep, setActiveStep] = React.useState(0);
  // const steps = ['Setup', 'Assignee(s)', 'Item(s)', 'Task(s)'];
  const [useJobPlan, setUseJobPlan] = React.useState(false);

  const steps = useJobPlan ? ['Setup', 'Job Plan'] : ['Setup', 'Assignee(s)', 'Item(s)', 'Task(s)'];

  const isLastStep = activeStep === steps.length - 1;

  const handleNext = async () => {
    const currentStepFields = getCurrentStepFields(activeStep);

    if (!useJobPlan && activeStep === 1) {
      const assigneeList = watch('assignee') || [];
      if (assigneeList.length === 0 || assigneeList.some((a) => !a.user_id)) {
        setError('assignee', { type: 'manual', message: 'At least one user must be selected.' });
        return;
      }
    }
    if (!useJobPlan && activeStep === 3) {
      const tasks = watch('procedures') || [];
      if (tasks.length === 0) {
        setError('procedures', { type: 'manual', message: 'At least one task must be added.' });
        return;
      }
    }
    const isValid = await trigger(currentStepFields);

    const itemsValue = watch('items');
    const hasIncompleteItems = itemsValue.some((item, index) => {
      if (!item.item_id && !item.request_qty) {
        setError(`items.${index}.item_id`, { type: 'manual', message: 'Please select one item or remove the item field to move next.' });
        return true;
      }
      return false;
    });
    if (activeStep === 2 && hasIncompleteItems) {
      return;
    }

    if (isValid) {
      // Move to the next step if valid
      setActiveStep((prevActiveStep) => prevActiveStep + 1);
      clearErrors();
    }
  };

  const getCurrentStepFields = (step) => {
    if (useJobPlan) {
      switch (step) {
        case 0:
          return ['title', 'workorder_no', 'asset_or_location_id', 'priority'];
        case 1:
          return ['jp_id'];
        // case 2:
        //   return ['items'];
        // case 3:
        //   return ['task_detail'];
        default:
          return [];
      }
    } else {
      switch (step) {
        case 0:
          return ['title', 'workorder_no', 'asset_or_location_id', 'priority'];
        case 1:
          return ['assignee'];
        case 2:
          return ['items'];
        case 3:
          return ['task_detail'];
        default:
          return [];
      }
    }
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const {
    fields: usersFields,
    append: appentUsers,
    remove
  } = useFieldArray({
    control,
    name: 'assignee'
  });
  const assigneeListValue = watch('assignee');
  const itemsListValue = watch('items');

  const {
    fields: items,
    append: appentItems,
    remove: removeItems
  } = useFieldArray({
    control,
    name: 'items'
  });
  return (
    <Stack component={'form'} noValidate onSubmit={handleSubmit(onSubmit)}>
      <Stack direction={'row'} justifyContent={'center'} p={4}>
        <Box sx={{ width: '100%', maxWidth: 'md' }}>
          <Stepper activeStep={activeStep}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </Box>
      </Stack>
      <Grid container spacing={2}>
        {activeStep === 0 && (
          <>
            <Grid size={4}>
              <FormControl fullWidth>
                <Controller
                  name="workorder_no"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      size="small"
                      error={Boolean(errors.workorder_no)}
                      required
                      id="standard-workorder_no-type"
                      type="text"
                      {...field}
                      label="Work Order No."
                      variant="outlined"
                      color="secondary"
                      helperText={errors.workorder_no ? errors.workorder_no.message : ''}
                      onChange={(e) => {
                        const upperCasedValue = e.target.value.toUpperCase().replace(/\s/g, '');
                        field.onChange(upperCasedValue);
                      }}
                      value={field.value ? field.value.toUpperCase() : ''}
                      sx={{
                        '& .MuiInputBase-root': {
                          backgroundColor: '#EDF3F9', // Background color
                          borderRadius: 1, // Border radius
                          boxShadow: 'inset -2px -2px 8px rgba(51, 31, 183, 0.2)' // Shade at top-left corner
                        },
                        '& .MuiOutlinedInput-root': {
                          borderColor: errors.workorder_no ? '#d32f2f' : 'transparent' // Optional: border color when there's an error
                        }
                      }}
                    />
                  )}
                />
              </FormControl>
            </Grid>
            <Grid size={4}>
              <FormControl fullWidth>
                <Controller
                  name="due_date"
                  control={control}
                  render={({ field }) => (
                    <DatePicker
                      disablePast
                      required
                      id="standard-due_date"
                      {...field}
                      label="Due Date"
                      variant="outlined"
                      color="secondary"
                      helperText={errors.due_date ? errors.due_date.message : ''}
                      slotProps={{
                        textField: {
                          size: 'small',
                          helperText: errors.due_date ? errors.due_date.message : '',
                          error: Boolean(errors.due_date)
                        }
                      }}
                      sx={{
                        '& .MuiInputBase-root': {
                          backgroundColor: '#EDF3F9', // background color
                          borderRadius: 1, // border radius
                          boxShadow: 'inset -1px -1px 4px rgba(51, 31, 183, 0.2)' // shadow at the top-left corner with the specified color
                        },
                        '& .MuiOutlinedInput-root': {
                          borderColor: errors.due_date ? '#d32f2f' : 'transparent' // border color when there's an error
                        }
                      }}
                    />
                  )}
                />
              </FormControl>
            </Grid>
            <Grid size={4}>
              <FormControl fullWidth>
                <Controller
                  name="title"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      error={Boolean(errors.title)}
                      size="small"
                      id="standard-title-type"
                      required
                      type="text"
                      {...field}
                      label="Title"
                      variant="outlined"
                      color="secondary"
                      helperText={errors.title ? errors.title.message : ''}
                      sx={{
                        '& .MuiInputBase-root': {
                          backgroundColor: '#EDF3F9', // background color
                          borderRadius: 1, // border radius
                          boxShadow: 'inset -1px -1px 4px rgba(51, 31, 183, 0.2)' // shadow at the top-left with desired color
                        },
                        '& .MuiOutlinedInput-root': {
                          borderColor: errors.title ? '#d32f2f' : 'transparent' // border color when error occurs
                        }
                      }}
                    />
                  )}
                />
              </FormControl>
            </Grid>
            <Grid size={4}>
              <Show>
                <Show.When isTrue={isAssetsPending || isLocationsLoading}>
                  <FormFieldSkeleton />
                </Show.When>
                <Show.Else>
                  <FormControl fullWidth error={Boolean(errors.asset_or_location_id)} required size="small">
                    <Controller
                      name="asset_or_location_id"
                      control={control}
                      render={({ field }) => (
                        <Autocomplete
                          id="asset_or_location_id-autocomplete"
                          options={[...assets, ...locations]}
                          groupBy={(option) => (assets.some((a) => a._id === option._id) ? 'Select Asset' : 'Select Location')}
                          getOptionLabel={(option) => option.assetName || option.name || ''}
                          isOptionEqualToValue={(option, value) => option._id === value._id}
                          value={[...assets, ...locations].find((item) => item._id === field.value) || null}
                          onChange={(_, newValue) => {
                            field.onChange(newValue ? newValue._id : null);
                          }}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              size="small"
                              label="Location / Assets"
                              variant="outlined"
                              color="secondary"
                              error={Boolean(errors.asset_or_location_id)}
                              helperText={errors.asset_or_location_id?.message || ''}
                              sx={{
                                '& .MuiInputBase-root': {
                                  backgroundColor: '#EDF3F9',
                                  borderRadius: 1,
                                  boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)',
                                  transition: 'box-shadow 0.3s ease'
                                },
                                '& .MuiOutlinedInput-root': {
                                  borderColor: errors.asset_or_location_id ? '#d32f2f' : 'transparent'
                                }
                              }}
                            />
                          )}
                          ListboxProps={{
                            sx: {
                              '& .MuiAutocomplete-groupLabel': {
                                fontWeight: 'bold',
                                backgroundColor: '#E5EAF0',
                                textAlign: 'center',
                                color: '#4D4E50'
                              }
                            },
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
              <FormControl fullWidth>
                <Controller
                  name="asset_downtime"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      error={Boolean(errors.asset_downtime)}
                      size="small"
                      {...field}
                      label="Downtime (In hours)"
                      type="number"
                      value={field.value ?? ''}
                      slotProps={{ htmlInput: { step: 0.1, min: 0.0 } }}
                      variant="outlined"
                      color="secondary"
                      sx={{
                        backgroundColor: '#EDF3F9',
                        borderRadius: 1,
                        '& .MuiInputBase-root': {
                          boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)',
                          transition: 'box-shadow 0.3s ease'
                        }
                      }}
                      onKeyDown={(e) => {
                        if (e.key === '-' || (e.key === 'ArrowDown' && e.target.value <= 0)) {
                          e.preventDefault();
                        }
                      }}
                      onChange={(e) => {
                        const value = parseFloat(e.target.value);
                        field.onChange(value < 0 ? 0 : value);
                      }}
                      helperText={errors.asset_downtime ? errors.asset_downtime.message : ''}
                    />
                  )}
                />
              </FormControl>
            </Grid>
            <Grid size={4}>
              <Show>
                <Show.When isTrue={isSafetyListLoading}>
                  <FormFieldSkeleton />
                </Show.When>
                <Show.Else>
                  <FormControl fullWidth error={!!errors.safety_precaution?.message} size="small">
                    <Controller
                      name="safety_precaution"
                      control={control}
                      render={({ field }) => (
                        <Autocomplete
                          id="safety_precaution-autocomplete"
                          options={safetyList}
                          getOptionLabel={(option) => option.name || ''}
                          isOptionEqualToValue={(option, value) => option._id === value._id}
                          value={safetyList.find((item) => item._id === field.value) || null}
                          onChange={(_, newValue) => {
                            field.onChange(newValue ? newValue._id : null);
                          }}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              label="Safety Precautions"
                              variant="outlined"
                              color="secondary"
                              size="small"
                              error={!!errors.safety_precaution}
                              helperText={errors.safety_precaution ? errors.safety_precaution.message : ''}
                              sx={{
                                '& .MuiInputBase-root': {
                                  backgroundColor: '#EDF3F9',
                                  borderRadius: 1,
                                  boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)',
                                  transition: 'box-shadow 0.3s ease'
                                },
                                '& .MuiOutlinedInput-root': {
                                  borderColor: errors.safety_precaution ? '#d32f2f' : 'transparent'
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
              <FormControl fullWidth error={Boolean(errors.work_request_id)} size="small">
                <Controller
                  name="work_request_id"
                  control={control}
                  render={({ field }) => (
                    <Autocomplete
                      id="work-request-autocomplete"
                      options={workRequests}
                      getOptionLabel={(option) => option?.request_title || ''}
                      isOptionEqualToValue={(option, value) => option.work_request_id === value.work_request_id}
                      value={workRequests.find((item) => item.work_request_id === field.value) || null}
                      onChange={(_, newValue) => field.onChange(newValue ? newValue.work_request_id : '')}
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Work Request"
                          variant="outlined"
                          color="secondary"
                          size="small"
                          error={Boolean(errors.work_request_id)}
                          helperText={errors.work_request_id ? errors.work_request_id.message : ''}
                          sx={{
                            '& .MuiInputBase-root': {
                              backgroundColor: '#EDF3F9',
                              borderRadius: 1,
                              boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)',
                              transition: 'box-shadow 0.3s ease'
                            },
                            '& .MuiOutlinedInput-root': {
                              borderColor: errors.work_request_id ? '#d32f2f' : 'transparent'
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
            </Grid>
            <Grid size={4}>
              <InputLabel>Use Job Plan</InputLabel>
              <FormControl fullWidth>
                <ToggleButtonGroup
                  exclusive
                  value={useJobPlan ? 'on' : 'off'}
                  onChange={(_, newValue) => {
                    if (newValue !== null) setUseJobPlan(newValue === 'on');
                    setActiveStep(0);
                  }}
                  fullWidth
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                    transition: 'box-shadow 0.3s ease'
                  }}
                >
                  <ToggleButton value="off" aria-label="off" disableRipple color="primary">
                    No
                  </ToggleButton>
                  <ToggleButton value="on" aria-label="on" disableRipple color="success">
                    Yes
                  </ToggleButton>
                </ToggleButtonGroup>
              </FormControl>
            </Grid>
            <Grid size={8}>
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
          </>
        )}
        {/* {activeStep === 1 && ( */}
        {activeStep === 1 && !useJobPlan && (
          <Box width={'100%'}>
            <Grid container spacing={2}>
              {usersFields.map((item, index) => (
                <Grid size={12} key={item.id}>
                  <Box width={'100%'}>
                    <Grid container spacing={2}>
                      <Grid size={5.5}>
                        <Show>
                          <Show.When isTrue={isUsersLoading}>
                            <FormFieldSkeleton />
                          </Show.When>
                          <Show.Else>
                            <FormControl fullWidth error={Boolean(errors.assignee?.[index]?.user_id)} required size="small">
                              <Controller
                                name={`assignee.${index}.user_id`}
                                control={control}
                                render={({ field }) => (
                                  <Autocomplete
                                    id={`user_id-autocomplete-${index}`}
                                    options={users}
                                    getOptionLabel={(option) => option.userName || ''}
                                    isOptionEqualToValue={(option, value) => option._id === value._id}
                                    value={users.find((item) => item._id === field.value) || null}
                                    onChange={(_, newValue) => {
                                      field.onChange(newValue ? newValue._id : null);
                                    }}
                                    renderInput={(params) => (
                                      <TextField
                                        {...params}
                                        label="User"
                                        required
                                        variant="outlined"
                                        size="small"
                                        color="secondary"
                                        error={Boolean(errors.assignee?.[index]?.user_id)}
                                        helperText={errors.assignee?.[index]?.user_id ? errors.assignee[index].user_id.message : ''}
                                        sx={{
                                          '& .MuiInputBase-root': {
                                            backgroundColor: '#EDF3F9',
                                            borderRadius: 1,
                                            boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)',
                                            transition: 'box-shadow 0.3s ease'
                                          },
                                          '& .MuiOutlinedInput-root': {
                                            borderColor: Boolean(errors.assignee?.[index]?.user_id) ? '#d32f2f' : 'transparent'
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
                              <FormHelperText>
                                {errors.assignee?.[index]?.user_id ? errors.assignee[index].user_id.message : ''}
                              </FormHelperText>
                            </FormControl>
                          </Show.Else>
                        </Show>
                      </Grid>

                      <Grid size={5.5}>
                        <FormControl fullWidth error={Boolean(errors.assignee?.[index]?.alloted_assignee_hours)}>
                          <Controller
                            name={`assignee.${index}.alloted_assignee_hours`}
                            control={control}
                            render={({ field }) => (
                              <TextField
                                size="small"
                                required
                                slotProps={{
                                  htmlInput: { step: 0.1, min: 0.0 }
                                }}
                                id={`quantity-${index}`}
                                type="number"
                                {...field}
                                label="Hours"
                                sx={{
                                  backgroundColor: '#EDF3F9',
                                  borderRadius: 1,
                                  boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                                  transition: 'box-shadow 0.3s ease'
                                }}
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
                                helperText={
                                  errors.assignee?.[index]?.alloted_assignee_hours
                                    ? errors.assignee[index].alloted_assignee_hours.message
                                    : ''
                                }
                              />
                            )}
                          />
                        </FormControl>
                      </Grid>
                      <Grid size={1} display={'flex'} alignItems={'center'}>
                        <Button variant="outlined" color="error" disabled={assigneeListValue.length <= 1} onClick={() => remove(index)}>
                          <IconTrash />
                        </Button>
                      </Grid>
                    </Grid>
                  </Box>
                </Grid>
              ))}
              <Grid size={12}>
                <Button
                  variant="outlined"
                  fullWidth
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                    transition: 'box-shadow 0.3s ease'
                  }}
                  startIcon={<IconPlus />}
                  onClick={() =>
                    appentUsers({
                      user_id: '',
                      alloted_assignee_hours: 0
                    })
                  }
                >
                  Add Users
                </Button>
              </Grid>
            </Grid>
          </Box>
        )}
        {activeStep === 2 && (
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
                            <FormControl fullWidth size="small" error={!!errors.items?.[index]?.item_id}>
                              <Controller
                                name={`items.${index}.item_id`}
                                control={control}
                                render={({ field }) => (
                                  <Autocomplete
                                    id={`item_id-autocomplete-${index}`}
                                    options={itemsList}
                                    getOptionLabel={(option) => option.name || ''}
                                    isOptionEqualToValue={(option, value) => option._id === value._id}
                                    value={itemsList.find((item) => item._id === field.value) || null}
                                    onChange={(_, newValue) => {
                                      field.onChange(newValue ? newValue._id : null);
                                    }}
                                    renderInput={(params) => (
                                      <TextField
                                        {...params}
                                        label="Item"
                                        variant="outlined"
                                        color="secondary"
                                        size="small"
                                        error={!!errors.items?.[index]?.item_id}
                                        sx={{
                                          '& .MuiInputBase-root': {
                                            backgroundColor: '#EDF3F9',
                                            borderRadius: 1,
                                            boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)',
                                            transition: 'box-shadow 0.3s ease'
                                          },
                                          '& .MuiOutlinedInput-root': {
                                            borderColor: errors.items?.[index]?.item_id ? '#d32f2f' : 'transparent'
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

                      <Grid size={5.5}>
                        <FormControl fullWidth>
                          <Controller
                            name={`items.${index}.request_qty`}
                            control={control}
                            render={({ field }) => (
                              <TextField
                                size="small"
                                id={`quantity-${index}`}
                                type="number"
                                {...field}
                                sx={{
                                  backgroundColor: '#EDF3F9',
                                  borderRadius: 1,
                                  boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                                  transition: 'box-shadow 0.3s ease'
                                }}
                                label="Required Quantity"
                                variant="outlined"
                                color="secondary"
                                error={!!errors.items?.[index]?.request_qty}
                                helperText={errors.items?.[index]?.request_qty ? errors.items[index].request_qty.message : ''}
                                disabled={!watch(`items.${index}.item_id`)}
                              />
                            )}
                          />
                        </FormControl>
                      </Grid>
                      <Grid size={1} display={'flex'} alignItems={'center'}>
                        <Button
                          variant="outlined"
                          color="error"
                          disabled={itemsListValue.length <= 0}
                          onClick={() => {
                            removeItems(index);
                          }}
                        >
                          <IconTrash size={20} />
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
                  variant="outlined"
                  fullWidth
                  startIcon={<IconPlus />}
                  onClick={() =>
                    appentItems({
                      item_id: '',
                      request_qty: 0
                    })
                  }
                >
                  Add Items
                </Button>
              </Grid>
            </Grid>
          </Box>
        )}
        {activeStep === 3 && (
          <Box width={'100%'}>
            <Grid container>
              <Grid size={12}>
                <FormControl fullWidth error={Boolean(errors.task_detail)}>
                  <ChipInputField
                    size="small"
                    id="task-detail-input"
                    name="task_detail"
                    control={control}
                    label="Tasks"
                    sx={{
                      backgroundColor: '#EDF3F9',
                      borderRadius: 1,
                      boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                      transition: 'box-shadow 0.3s ease'
                    }}
                  />
                  <FormHelperText>{errors.task_detail ? errors.task_detail.message : ''}</FormHelperText>
                </FormControl>
              </Grid>
            </Grid>
          </Box>
        )}

        {/* {activeStep === 1 && ( */}
        {activeStep === 1 && useJobPlan && (
          <Box width={'100%'}>
            <Grid container>
              <Grid size={12}>
                <Show>
                  <Show.When isTrue={isJobplansPending}>
                    <FormFieldSkeleton />
                  </Show.When>
                  <Show.Else>
                    {Array.isArray(jobplans) && jobplans.length > 0 ? (
                      <FormControl fullWidth error={Boolean(errors.jp_id)} size="small">
                        <InputLabel id="entity-select-label">Job Plans</InputLabel>
                        <Controller
                          name="jp_id"
                          control={control}
                          render={({ field }) => (
                            <Select
                              labelId="job_plans-select-label"
                              id="job_plans-select"
                              {...field}
                              variant="outlined"
                              color="secondary"
                              label="Job Plans"
                            >
                              {jobplans.map((item) => (
                                <MenuItem key={item._id} value={item._id}>
                                  {item.jp_title}
                                </MenuItem>
                              ))}
                            </Select>
                          )}
                        />
                        <FormHelperText color="error">{errors.jp_id ? errors.jp_id.message : ''}</FormHelperText>
                      </FormControl>
                    ) : (
                      <Typography color="error" variant="body2">
                        No job plans available. Please create a job plan to proceed.
                      </Typography>
                    )}
                  </Show.Else>
                </Show>
              </Grid>
              {/* <Grid size={12}>
                <Divider />
              </Grid> */}
            </Grid>
          </Box>
        )}
        <Grid size={12}>
          <Stack direction={'row'} justifyContent={'flex-end'} spacing={1} mt={2}>
            <Show.When isTrue={activeStep !== 0}>
              <Button onClick={handleBack}>Back</Button>
            </Show.When>
            <Show>
              <Show.When isTrue={isLastStep}>
                <LoadButton variant="contained" disabled={isPending} isLoading={isPending} type="submit">
                  {editObject ? 'Save Work Order' : 'Create Work Order'}
                </LoadButton>
              </Show.When>
              <Show.Else>
                <Button variant="contained" onClick={handleNext}>
                  Next
                </Button>
              </Show.Else>
            </Show>
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
};

export default Form;
