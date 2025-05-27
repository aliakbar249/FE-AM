import React, { useEffect } from 'react';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import moment from 'moment';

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
import Typography from '@mui/material/Typography';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Divider from '@mui/material/Divider';
import { Autocomplete } from '@mui/material';

// @project
import LoadButton from 'components/load-button';
import Show from 'components/utils/show';
import FormFieldSkeleton from 'components/form-fields/form-field-skeleton';
import useActiveLocations from 'hooks/data-hooks/useLocation';
import useActiveAssets from 'hooks/data-hooks/useAssets';
import useActiveUsers from 'hooks/data-hooks/useUsers';
import ChipInputField from 'components/form-fields/chip-inputfield';
import { generateArrayOfLength } from 'utils/helper-functions';
import WeekDaysSelector from 'components/form-fields/week-days-selector';
import useItems from 'hooks/data-hooks/useItems';
import useActiveSafetyList from 'hooks/data-hooks/useSafety';
import DatePicker from 'components/mui/date-picker';

// @icons
import { IconTrash, IconPlus } from '@tabler/icons-react';
import useJobPlans from 'hooks/data-hooks/useJobPlan';
// import moment from 'moment'; // make sure this is imported

// ============================|| Add Type ||============================ //
const validationSchema = Yup.object().shape({
  pm_no: Yup.string().required('Work Order is required'),
  pm_title: Yup.string().required('Title is required'),
  jp_id: Yup.string(),
  location_asset_detail: Yup.array()
    .of(
      Yup.object().shape({
        asset_or_location_id: Yup.string().required('Asset or Location is required'),
        asset_downtime: Yup.number()
          // .typeError('Must be a number')
          // .positive('Must be a positive number')
          .nullable()
          .notRequired()
          .test('is-decimal', 'Must be a valid decimal value', (value) => (value ? /^\d+(\.\d{1,2})?$/.test(value) : true))
      })
    )
    .min(1, 'At least one entry is required'),
  recurring_type: Yup.string().oneOf(['no_repeat', 'weekly', 'daily', 'monthly', 'yearly']).required('recurring_type is required'),
  priority: Yup.string().oneOf(['none', 'L', 'M', 'H']).required('Priority is required'),
  safety_precaution: Yup.string(),
  end_date: Yup.string(),
  start_date: Yup.string(),
  recurring_day: Yup.array()
    .of(Yup.string())
    .when('recurring_type', {
      is: (val) => val === 'weekly' || val === 'daily',
      then: (schema) => schema.min(1, 'Please select at least one day for recurring'),
      otherwise: (schema) => schema.notRequired()
    })
  // assignee: Yup.array()
  //   .of(
  //     Yup.object().shape({
  //       user_id: Yup.string(),
  //       alloted_assignee_hours: Yup.number().typeError('Hours must be a number')
  // .min(0.1, 'Hours must be at least 0.1')
  // .required('Hours are required')
  //   })
  // )
  // .min(1, 'At least one assignee is required')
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
  // procedures: Yup.array().of(Yup.string().required('Task is required')).min(1, 'At least one task is required')
});

const setupsDefaultValue = { asset_or_location_id: '', asset_downtime: '0.0' };
// const assigneeDefaultValue = {
//   user_id: '',
//   alloted_assignee_hours: 0.0
// };
// const itemsDefaultValue = {
//   item_id: '',
//   request_qty: 0.0
// };

const defaultValues = {
  pm_title: '',
  pm_no: '',
  jp_id: '',
  priority: 'none',
  location_asset_detail: [setupsDefaultValue],
  start_date: moment(),
  end_date: moment().add(1, 'day'),
  safety_precaution: '',
  // assignee: [assigneeDefaultValue],
  // items: [itemsDefaultValue],
  status: 'active',
  // procedures: [],
  recurring_type: 'no_repeat'
};

const Form = ({ onSubmit, isPending, editObject }) => {
  const { data: locations, isPending: isLocationsLoading } = useActiveLocations();
  const { data: safetyList, isPending: isSafetyListLoading } = useActiveSafetyList();
  const { data: assets, isPending: isAssetsPending } = useActiveAssets();
  const { data: jobplans, isPending: isJobplansPending } = useJobPlans();
  const { data: users, isPending: isUsersLoading } = useActiveUsers();
  const { data: itemsList, isPending: isItemsLoading } = useItems();

  const {
    control,
    handleSubmit,
    formState: { errors },
    clearErrors,
    watch,
    setError,
    trigger,
    setValue
  } = useForm({
    defaultValues: defaultValues,
    resolver: yupResolver(validationSchema)
  });

  const [activeStep, setActiveStep] = React.useState(0);
  const jpId = watch('jp_id');
  const isJBSelected = !!jpId;

  const steps = isJBSelected ? ['Setup', 'Scheduling'] : ['Setup', 'Assignee(s)', 'Item(s)', 'Task(s)', 'Scheduling'];

  const isLastStep = activeStep === steps.length - 1;

  const handleNext = async () => {
    const jpId = watch('jp_id');
    const isJBSelected = !!jpId;
    const currentStepFields = getCurrentStepFields(activeStep, isJBSelected);

    if (!isJBSelected && activeStep === 1) {
      const assigneeList = watch('assignee') || [];
      if (assigneeList.length === 0 || assigneeList.some((a) => !a.user_id)) {
        setError('assignee', { type: 'manual', message: 'At least one user must be selected.' });
        return;
      }
    }

    if (!isJBSelected && activeStep === 3) {
      const tasks = watch('procedures') || [];
      if (tasks.length === 0) {
        setError('procedures', { type: 'manual', message: 'At least one task must be added.' });
        return;
      }
    }

    const itemsValue = watch('items');
    const hasIncompleteItems = itemsValue.some((item, index) => {
      if (!item.item_id && !item.request_qty) {
        setError(`items.${index}.item_id`, { type: 'manual', message: 'Please select one item or remove the item field to move next.' });
        return true;
      }
      return false;
    });

    const isValid = await trigger(currentStepFields);
    if (isValid) {
      setActiveStep((prevActiveStep) => prevActiveStep + 1);
      clearErrors();
    }
  };

  const getCurrentStepFields = (step, isJBSelected) => {
    if (!isJBSelected) {
      switch (step) {
        case 0:
          return ['pm_title', 'pm_no', 'location_asset_detail[0].asset_or_location_id', 'jp_id'];
        case 1:
          return ['assignee'];
        case 2:
          return ['items'];
        case 3:
          return ['task_detail'];
        case 4:
          return ['recurring_type', 'priority', 'start_date', 'end_date'];
        default:
          return [];
      }
    } else {
      switch (step) {
        case 0:
          return ['pm_title', 'pm_no', 'location_asset_detail[0].asset_or_location_id', 'jp_id'];
        case 1:
          return ['recurring_type', 'priority', 'start_date', 'end_date'];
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
  const recurrringValue = watch('recurring_type');
  const {
    fields: items,
    append: appentItems,
    remove: removeItems
  } = useFieldArray({
    control,
    name: 'items'
  });

  const {
    fields: location_asset_detail,
    append: appentSetups,
    remove: removeSetups
  } = useFieldArray({
    control,
    name: 'location_asset_detail'
  });
  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      console.log('Errors=>', errors);
    }
  }, [errors]);

  const recurringValue = watch('recurring_type', 'no_repeat');
  const startDate = watch('start_date');

  const today = moment();
  const twoDaysLater = moment().add(2, 'days');
  useEffect(() => {
    if (!startDate) return;

    const startMoment = moment(startDate);
    let endDate;

    if (recurringValue === 'weekly') {
      endDate = startMoment.add(7, 'days');
    } else if (recurringValue === 'monthly') {
      endDate = startMoment.add(1, 'month');
    } else if (recurringValue === 'yearly') {
      endDate = startMoment.add(1, 'year');
    } else {
      endDate = startMoment.add(1, 'day');
    }

    setValue('end_date', endDate);
  }, [startDate, recurringValue, setValue]);

  useEffect(() => {
    if (!startDate) {
      setValue('start_date', twoDaysLater);
    }
  }, [startDate, setValue, twoDaysLater]);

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
        <Grid size={12}>
          <Stack direction={'row'} justifyContent={'space-between'} mt={2}>
            <Button disabled={activeStep === 0} onClick={handleBack}>
              Back
            </Button>
            {isLastStep ? (
              <LoadButton variant="contained" disabled={isPending} isLoading={isPending} type="submit">
                {editObject ? 'Save PM' : 'Create PM'}
              </LoadButton>
            ) : (
              <Button variant="contained" onClick={handleNext}>
                Next
              </Button>
            )}
          </Stack>
        </Grid>
        <Grid size={12}>
          <Divider />
        </Grid>
        {/* region first step */}
        {activeStep === 0 && (
          <>
            <Grid size={4}>
              <FormControl fullWidth>
                <Controller
                  name="pm_no"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      size="small"
                      required
                      error={Boolean(errors.pm_no)}
                      id="standard-pm_no-type"
                      type="text"
                      {...field}
                      label="PM No."
                      variant="outlined"
                      color="secondary"
                      helperText={errors.pm_no ? errors.pm_no.message : ''}
                      onChange={(e) => {
                        // Remove spaces and convert to uppercase
                        const upperCasedValue = e.target.value.toUpperCase().replace(/\s/g, '');
                        field.onChange(upperCasedValue);
                      }}
                      value={field.value ? field.value.toUpperCase() : ''}
                      sx={{
                        '& .MuiInputBase-root': {
                          backgroundColor: '#EDF3F9',
                          borderRadius: 1,
                          boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                          transition: 'box-shadow 0.3s ease'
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
                  name="pm_title"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      size="small"
                      error={Boolean(errors.pm_title)}
                      id="standard-pm_title-type"
                      required
                      type="text"
                      {...field}
                      label="Title"
                      variant="outlined"
                      color="secondary"
                      helperText={errors.pm_title ? errors.pm_title.message : ''}
                      sx={{
                        '& .MuiInputBase-root': {
                          backgroundColor: '#EDF3F9',
                          borderRadius: 1,
                          boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)',
                          transition: 'box-shadow 0.3s ease'
                        }
                      }}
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
                  <FormControl fullWidth error={Boolean(errors.safety_precaution)} size="small">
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
                              maxHeight: 400,
                              overflowY: 'auto'
                            }
                          }}
                        />
                      )}
                    />
                    <FormHelperText>{errors.safety_precaution ? errors.safety_precaution.message : ''}</FormHelperText>
                  </FormControl>
                </Show.Else>
              </Show>
            </Grid>
            <Grid size={12}>
              <Divider />
            </Grid>

            <Grid size={12}>
              <Show>
                <Show.When isTrue={isJobplansPending}>
                  <FormFieldSkeleton />
                </Show.When>
                <Show.Else>
                  {Array.isArray(jobplans) && jobplans.length > 0 ? (
                    <FormControl fullWidth error={Boolean(errors.jp_id)} size="small">
                      <Controller
                        name="jp_id"
                        control={control}
                        render={({ field }) => (
                          <Autocomplete
                            id="job_plans-autocomplete"
                            options={jobplans}
                            getOptionLabel={(option) => option.jp_title || ''}
                            isOptionEqualToValue={(option, value) => option._id === value._id}
                            value={field.value ? jobplans.find((item) => item._id === field.value) || null : null}
                            onChange={(_, newValue) => {
                              field.onChange(newValue ? newValue._id : '');
                            }}
                            renderInput={(params) => (
                              <TextField
                                {...params}
                                label="Job Plans"
                                variant="outlined"
                                color="secondary"
                                size="small"
                                sx={{
                                  '& .MuiInputBase-root': {
                                    backgroundColor: '#EDF3F9',
                                    borderRadius: 1,
                                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)',
                                    transition: 'box-shadow 0.3s ease'
                                  },
                                  '& .MuiOutlinedInput-root': {
                                    borderColor: errors.jp_id ? '#d32f2f' : 'transparent'
                                  }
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
            <Grid size={12}>
              <Divider />
            </Grid>

            <Grid size={12}>
              <Grid container spacing={2}>
                {location_asset_detail.map((setup, index) => (
                  <Grid key={setup.id} size={12}>
                    <Box>
                      <Grid container spacing={2} alignItems={'center'}>
                        <Grid size={5.5}>
                          <Show>
                            <Show.When isTrue={isAssetsPending || isLocationsLoading}>
                              <FormFieldSkeleton />
                            </Show.When>
                            <Show.Else>
                              <FormControl
                                fullWidth
                                error={Boolean(errors.location_asset_detail?.[index]?.asset_or_location_id)}
                                required
                                size="small"
                              >
                                <Controller
                                  name={`location_asset_detail.${index}.asset_or_location_id`}
                                  control={control}
                                  render={({ field }) => (
                                    <Autocomplete
                                      id={`asset_or_location_id-autocomplete-${index}`}
                                      options={[...assets, ...locations]}
                                      groupBy={(option) => (assets.some((a) => a._id === option._id) ? 'Select Asset' : 'Select Location')}
                                      getOptionLabel={(option) => option.assetName || option.name || ''}
                                      isOptionEqualToValue={(option, value) => option._id === value._id}
                                      value={[...assets, ...locations].find((item) => item._id === field.value) || null}
                                      onChange={(_, newValue) => {
                                        field.onChange(newValue ? newValue._id : '');
                                      }}
                                      renderInput={(params) => (
                                        <TextField
                                          {...params}
                                          size="small"
                                          label="Location / Assets"
                                          variant="outlined"
                                          color="secondary"
                                          sx={{
                                            '& .MuiInputBase-root': {
                                              backgroundColor: '#EDF3F9',
                                              borderRadius: 1,
                                              boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)',
                                              transition: 'box-shadow 0.3s ease'
                                            },
                                            '& .MuiOutlinedInput-root': {
                                              borderColor: errors.location_asset_detail?.[index]?.asset_or_location_id
                                                ? '#d32f2f'
                                                : 'transparent'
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
                                          maxHeight: 400,
                                          overflowY: 'auto'
                                        }
                                      }}
                                    />
                                  )}
                                />

                                <FormHelperText color="error">
                                  {errors.location_asset_detail?.[index]?.asset_or_location_id
                                    ? errors.location_asset_detail?.[index]?.asset_or_location_id.message
                                    : ''}
                                </FormHelperText>
                              </FormControl>
                            </Show.Else>
                          </Show>
                        </Grid>
                        <Grid size={5.5}>
                          <FormControl fullWidth>
                            <Controller
                              name={`location_asset_detail.${index}.asset_downtime`}
                              control={control}
                              render={({ field }) => (
                                <TextField
                                  size="small"
                                  error={Boolean(errors.location_asset_detail?.[index]?.asset_downtime)}
                                  {...field}
                                  label="Downtime (In hours)"
                                  type="number"
                                  slotProps={{ htmlInput: { step: '0.01' } }}
                                  variant="outlined"
                                  color="secondary"
                                  helperText={
                                    errors.location_asset_detail?.[index]?.asset_downtime
                                      ? errors.location_asset_detail?.[index]?.asset_downtime.message
                                      : ''
                                  }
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
                          <Button
                            variant="outlined"
                            fullWidth
                            color="error"
                            disabled={location_asset_detail.length <= 1}
                            onClick={() => removeSetups(index)}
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
                    variant="outlined"
                    startIcon={<IconPlus />}
                    fullWidth
                    onClick={() => appentSetups(setupsDefaultValue)}
                  >
                    Add More
                  </Button>
                </Grid>
              </Grid>
            </Grid>
          </>
        )}
        {/* endregion */}
        {!isJBSelected && activeStep === 1 && (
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
                                name={`.assignee.${index}.user_id`}
                                control={control}
                                render={({ field }) => (
                                  <Autocomplete
                                    id={`user_id-autocomplete-${index}`}
                                    options={users}
                                    getOptionLabel={(option) => option.userName || ''}
                                    isOptionEqualToValue={(option, value) => option._id === value._id}
                                    value={users.find((item) => item._id === field.value) || null}
                                    onChange={(_, newValue) => {
                                      field.onChange(newValue ? newValue._id : '');
                                    }}
                                    renderInput={(params) => (
                                      <TextField
                                        {...params}
                                        label="User"
                                        required
                                        variant="outlined"
                                        size="small"
                                        color="secondary"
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
                                        maxHeight: 400,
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
                                slotProps={{
                                  htmlInput: { step: 0.1, min: 0.0 }
                                }}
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
                                helperText={
                                  errors.assignee?.[index]?.alloted_assignee_hours
                                    ? errors.assignee[index].alloted_assignee_hours.message
                                    : ''
                                }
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
                    appentUsers({
                      user_id: '',
                      alloted_assignee_hours: 0
                    })
                  }
                >
                  Add User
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
                            <FormControl fullWidth error={Boolean(errors.items?.[index]?.item_id)} size="small">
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
                                      field.onChange(newValue ? newValue._id : '');
                                    }}
                                    renderInput={(params) => (
                                      <TextField
                                        {...params}
                                        label="Item"
                                        variant="outlined"
                                        color="secondary"
                                        size="small"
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
                                        maxHeight: 400,
                                        overflowY: 'auto'
                                      }
                                    }}
                                  />
                                )}
                              />
                              <FormHelperText>{errors.items?.[index]?.item_id ? errors.items[index].item_id.message : ''}</FormHelperText>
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
                                    backgroundColor: '#EDF3F9', // Apply background color here
                                    borderRadius: 1
                                  }}
                                />
                              );
                            }}
                          />
                        </FormControl>
                      </Grid>
                      <Grid size={1} display={'flex'} alignItems={'center'}>
                        <Button variant="outlined" color="error" disabled={itemsListValue.length <= 1} onClick={() => removeItems(index)}>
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
                  startIcon={<IconPlus />}
                  onClick={() =>
                    appentItems({
                      item_id: '',
                      request_qty: 0
                    })
                  }
                  sx={{
                    backgroundColor: '#EDF3F9',
                    borderRadius: 1,
                    boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                    transition: 'box-shadow 0.3s ease'
                  }}
                >
                  Add Item
                </Button>
              </Grid>
            </Grid>
          </Box>
        )}
        {activeStep === 3 && (
          <Box width={'100%'}>
            <Grid container>
              <Grid size={12}>
                <FormControl fullWidth error={Boolean(errors.procedures)}>
                  <ChipInputField
                    size="small"
                    id="standard-procedures-type"
                    name="procedures"
                    control={control}
                    label="Tasks"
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
        {/* {activeStep === 4 && ( */}
        {activeStep === (isJBSelected ? 1 : 4) && (
          <Box width={'100%'}>
            <Grid container spacing={2}>
              <Grid size={4}>
                <FormControl fullWidth error={Boolean(errors.recurring_type)} required size="small">
                  <InputLabel id="status-select-label">Recurring</InputLabel>
                  <Controller
                    name="recurring_type"
                    control={control}
                    render={({ field }) => (
                      <Select
                        required
                        labelId="recurring_type-select-label"
                        id="recurring_type-select"
                        {...field}
                        variant="outlined"
                        color="secondary"
                        label="Recurring"
                        sx={{
                          backgroundColor: '#EDF3F9',
                          borderRadius: 1,
                          boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                          transition: 'box-shadow 0.3s ease'
                        }}
                      >
                        <MenuItem value="no_repeat">Does not repeat</MenuItem>
                        <MenuItem value="daily">Daily</MenuItem>
                        <MenuItem value="weekly">Weekly</MenuItem>
                        <MenuItem value="monthly">Monthly</MenuItem>
                        <MenuItem value="yearly">Yearly</MenuItem>
                      </Select>
                    )}
                  />
                  <FormHelperText color="error">{errors.recurring_type ? errors.recurring_type.message : ''}</FormHelperText>
                </FormControl>
              </Grid>
              <Grid size={4}>
                <FormControl fullWidth>
                  <Controller
                    name="start_date"
                    control={control}
                    render={({ field }) => (
                      <DatePicker
                        minDate={twoDaysLater}
                        disablePast
                        {...field}
                        disabled={recurrringValue === 'no_repeat'}
                        label="Start Date"
                        slotProps={{
                          textField: {
                            size: 'small',
                            helperText: errors.start_date?.message,
                            error: Boolean(errors.start_date),
                            inputRef: field.ref
                          }
                        }}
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
                <FormControl fullWidth>
                  <Controller
                    name="end_date"
                    control={control}
                    render={({ field }) => (
                      <DatePicker
                        minDate={twoDaysLater}
                        disablePast
                        {...field}
                        disabled
                        label="End Date"
                        slotProps={{
                          textField: {
                            size: 'small',
                            helperText: errors.end_date?.message,
                            error: Boolean(errors.end_date)
                          }
                        }}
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
              <Grid size={12}>
                <Show>
                  <Show.When isTrue={recurrringValue === 'weekly'}>
                    <Grid size={12}>
                      <FormControl>
                        <Controller
                          name="recurring_day"
                          control={control}
                          rules={{
                            validate: (value) => (value?.length > 0 ? true : 'Please select at least one day for recurring')
                          }}
                          render={({ field }) => <WeekDaysSelector {...field} />}
                        />
                        <FormHelperText>
                          {errors.recurring_day?.message || 'Repeats every week on selected days after completion.'}
                        </FormHelperText>
                      </FormControl>
                    </Grid>
                  </Show.When>
                  <Show.When isTrue={recurrringValue === 'daily'}>
                    <Grid size={12}>
                      <FormControl>
                        <Controller
                          name="recurring_day"
                          control={control}
                          defaultValue={['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']}
                          rules={{
                            validate: (value) => (value?.length > 0 ? true : 'Please select at least one day for recurring')
                          }}
                          render={({ field }) => <WeekDaysSelector {...field} />}
                        />
                        <FormHelperText>
                          {errors.recurring_day?.message || 'Repeats every day after completion of this Work Order.'}
                        </FormHelperText>
                      </FormControl>
                    </Grid>
                  </Show.When>
                  {/* <Show.When isTrue={recurrringValue === 'monthly'}>
                    <Stack direction={'row'} spacing={1}>
                      <Typography>Every</Typography>
                      <FormControl size="small" variant="standard">
                        <Select
                          id="count-select"
                          MenuProps={{
                            PaperProps: {
                              style: {
                                maxHeight: 200,
                                overflowY: 'auto'
                              }
                            }
                          }}
                          defaultValue={1}
                        >
                          {generateArrayOfLength(24, true).map((d) => (
                            <MenuItem key={d} value={d} divider sx={{ margin: 0 }}>
                              {d}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                      <Typography>month on the</Typography>
                      <FormControl size="small" variant="standard">
                        <Select
                          id="date-select"
                          MenuProps={{
                            PaperProps: {
                              style: {
                                maxHeight: 200,
                                overflowY: 'auto'
                              }
                            }
                          }}
                          defaultValue={'7th'}
                        >
                          {generateArrayOfLength(31, true).map((d) => {
                            if (d > 28) {
                              return (
                                <MenuItem key={d} value={`${d}th`} divider sx={{ margin: 0 }}>
                                  {d}th (or last)
                                </MenuItem>
                              );
                            }
                            return (
                              <MenuItem key={d} value={`${d}th`} divider sx={{ margin: 0 }}>
                                {d}th
                              </MenuItem>
                            );
                          })}
                        </Select>
                      </FormControl>
                    </Stack>
                    <FormHelperText>Repeats every month on the 7th day of the month after completion of this Work Order.</FormHelperText>
                  </Show.When> */}
                  <Show.When isTrue={recurrringValue === 'monthly'}>
                    <Stack direction={'row'} spacing={1}>
                      <Typography>Month on the</Typography>
                      <FormControl size="small" variant="standard">
                        <Controller
                          name="recurring_day"
                          control={control}
                          defaultValue={['7']}
                          render={({ field }) => (
                            <FormControl size="small" variant="standard">
                              <Select value={field.value?.[0] || '7'} onChange={(e) => field.onChange([e.target.value])}>
                                {generateArrayOfLength(31, true).map((d) => {
                                  const value = String(d);
                                  const label = d > 28 ? `${d}th (or last)` : `${d}th`;
                                  return (
                                    <MenuItem key={value} value={value}>
                                      {label}
                                    </MenuItem>
                                  );
                                })}
                              </Select>
                            </FormControl>
                          )}
                        />
                      </FormControl>
                      {/* Optional: another field for "recurring count" */}
                      <FormControl size="small" variant="standard">
                        <Controller
                          name="recurring_month_count"
                          control={control}
                          defaultValue={1}
                          render={({ field }) => (
                            <Select {...field}>
                              {[1, 2, 3, 6, 12].map((count) => (
                                <MenuItem key={count} value={count}>
                                  Every {count} month{count > 1 ? 's' : ''}
                                </MenuItem>
                              ))}
                            </Select>
                          )}
                        />
                      </FormControl>
                    </Stack>
                    <FormHelperText>Repeats every month on the selected day after completion of this Work Order.</FormHelperText>
                  </Show.When>

                  {/* <Show.When isTrue={recurrringValue === 'yearly'}>
                    <Stack direction={'row'} spacing={1}>
                      <Typography>Every</Typography>
                      <FormControl size="small" variant="standard">
                        <Select
                          id="year-select"
                          MenuProps={{
                            PaperProps: {
                              style: {
                                maxHeight: 200,
                                overflowY: 'auto'
                              }
                            }
                          }}
                          defaultValue={1}
                        >
                          {generateArrayOfLength(50, true).map((d) => (
                            <MenuItem key={d} value={d} divider sx={{ margin: 0 }}>
                              {d}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                      <Typography>year</Typography>
                    </Stack>
                    <FormHelperText>Repeats every year on 08/10 after completion of this Work Order.</FormHelperText>
                  </Show.When> */}
                  <Show.When isTrue={recurrringValue === 'yearly'}>
                    <Stack direction={'row'} spacing={1}>
                      <Typography>Every</Typography>
                      <FormControl size="small" variant="standard">
                        <Controller
                          name="recurring_day"
                          control={control}
                          defaultValue={['1']}
                          render={({ field }) => (
                            <FormControl size="small" variant="standard">
                              <Select value={field.value?.[0] || '1'} onChange={(e) => field.onChange([e.target.value])}>
                                {generateArrayOfLength(50, true).map((d) => (
                                  <MenuItem key={d} value={String(d)}>
                                    {d}
                                  </MenuItem>
                                ))}
                              </Select>
                            </FormControl>
                          )}
                        />
                      </FormControl>
                      <Typography>year</Typography>
                    </Stack>
                    <FormHelperText>Repeats every year on 08/10 after completion of this Work Order.</FormHelperText>
                  </Show.When>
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
                        sx={{
                          backgroundColor: '#EDF3F9',
                          borderRadius: 1,
                          boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)', // subtle top-left inner shadow
                          transition: 'box-shadow 0.3s ease'
                        }}
                        exclusive
                        aria-label="priority"
                        value={value}
                        onChange={(_, newValue) => onChange(newValue)}
                        fullWidth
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
                  <FormHelperText color="error">{errors.priority ? errors.priority.message : ''}</FormHelperText>
                </FormControl>
              </Grid>
            </Grid>
          </Box>
        )}
      </Grid>
    </Stack>
  );
};

export default Form;
