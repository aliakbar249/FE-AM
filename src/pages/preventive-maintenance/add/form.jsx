import React from 'react';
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
import DatePicker from 'components/mui/date-pciker';

// @icons
import { IconTrash, IconPlus } from '@tabler/icons-react';

// ============================|| Add Type ||============================ //
const validationSchema = Yup.object().shape({
  pm_no: Yup.string().required('Work Order is required'),
  title: Yup.string().required('Title is required'),
  setups: Yup.array()
    .of(
      Yup.object().shape({
        asset_or_location_id: Yup.string().required('Asset or Location is required'),
        asset_downtime: Yup.number()
          .typeError('Must be a number')
          .positive('Must be a positive number')
          .test('is-decimal', 'Must be a valid decimal value', (value) => (value ? /^\d+(\.\d{1,2})?$/.test(value) : true))
          .required('Asset Downtime is required')
      })
    )
    .min(1, 'At least one entry is required'),
  recurrring: Yup.string().oneOf(['weekly', 'daily', 'monthly', 'yearly']).required('recurrring is required'),
  calender: Yup.string().required('Date is required'),
  safety_precaution: Yup.string().required('Safety is required'),
  end_date: Yup.string(),
  start_date: Yup.string(),
  assignee: Yup.array()
    .of(
      Yup.object().shape({
        user_id: Yup.string().required('User is required'),
        alloted_assignee_hours: Yup.number()
          .typeError('Hours must be a number')
          .min(0.1, 'Hours must be at least 0.1')
          .required('Hours are required')
      })
    )
    .min(1, 'At least one assignee is required'),
  items: Yup.array()
    .of(
      Yup.object().shape({
        item_id: Yup.string().required('Item is required'),
        request_qty: Yup.number()
          .typeError('Request quantity must be a number')
          .min(1, 'Request quantity must be at least 1')
          .required('Request quantity is required')
      })
    )
    .min(1, 'At least one item is required'),
  task_detail: Yup.array().of(Yup.string().required('Task is required')).min(1, 'At least one task is required')
});

const setupsDefaultValue = { asset_or_location_id: '', asset_downtime: '0.0' };
const assigneeDefaultValue = {
  user_id: '',
  alloted_assignee_hours: 0.0
};
const itemsDefaultValue = {
  item_id: '',
  request_qty: 0.0
};

const defaultValues = {
  title: '',
  pm_no: '',
  setups: [setupsDefaultValue],
  start_date: moment(),
  end_date: moment().add(1, 'day'),
  safety_precaution: '',
  assignee: [assigneeDefaultValue],
  items: [itemsDefaultValue],
  status: 'active',
  task_detail: [],
  calender: moment().format('dddd, MMMM DD'),
  recurrring: ''
};

const Form = ({ onSubmit, isPending, editObject }) => {
  const { data: locations, isPending: isLocationsLoading } = useActiveLocations();
  const { data: safetyList, isPending: isSafetyListLoading } = useActiveSafetyList();
  const { data: assets, isPending: isAssetsPending } = useActiveAssets();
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
    defaultValues: defaultValues,
    resolver: yupResolver(validationSchema)
  });

  const [activeStep, setActiveStep] = React.useState(0);
  const steps = ['Setup', 'Assignee(s)', 'Item(s)', 'Task(s)', 'Scheduling'];

  const isLastStep = activeStep === steps.length - 1;

  const handleNext = async () => {
    // Define the current step fields
    const currentStepFields = getCurrentStepFields(activeStep);
    // Trigger validation for only the current step's fields
    const isValid = await trigger(currentStepFields);
    if (isValid) {
      // Move to the next step if valid
      clearErrors();
    }
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const getCurrentStepFields = (step) => {
    switch (step) {
      case 0:
        return ['title', 'workorder_no', 'safety_precaution', 'asset_or_location_id', 'asset_downtime'];
      case 1:
        return ['assignee'];
      case 2:
        return ['items'];
      case 3:
        return ['task_detail'];
      default:
        return [];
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
  const recurrringValue = watch('recurrring');
  const {
    fields: items,
    append: appentItems,
    remove: removeItems
  } = useFieldArray({
    control,
    name: 'items'
  });

  const {
    fields: setups,
    append: appentSetups,
    remove: removeSetups
  } = useFieldArray({
    control,
    name: 'setups'
  });

  // const {
  //   fields: locations_assets,
  //   append: appentLocationAssets,
  //   remove: removeLocationAssets
  // } = useFieldArray({
  //   control,
  //   name: 'locations_assets'
  // });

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
              <FormControl fullWidth error={Boolean(errors.pm_no)}>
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
                    />
                  )}
                />
              </FormControl>
            </Grid>
            <Grid size={4}>
              <FormControl fullWidth error={Boolean(errors.title)}>
                <Controller
                  name="title"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      size="small"
                      error={Boolean(errors.title)}
                      id="standard-title-type"
                      required
                      type="text"
                      {...field}
                      label="Title"
                      variant="outlined"
                      color="secondary"
                      helperText={errors.title ? errors.title.message : ''}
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
                  <FormControl fullWidth error={Boolean(errors.safety_precaution)} required size="small">
                    <InputLabel id="entity-select-label">Safety Precautions</InputLabel>
                    <Controller
                      name="safety_precaution"
                      control={control}
                      rules={{ required: true }}
                      render={({ field }) => (
                        <Select
                          required
                          labelId="safety_precaution-select-label"
                          id="safety_precaution-select"
                          {...field}
                          variant="outlined"
                          color="secondary"
                          label="Safety Precautions"
                        >
                          {safetyList.map((item) => (
                            <MenuItem key={item._id} value={item._id}>
                              {item.name}
                            </MenuItem>
                          ))}
                        </Select>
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
            <Grid item size={12}>
              <Grid container spacing={2}>
                {setups.map((setup, index) => (
                  <Grid key={setup.id} size={12}>
                    <Box>
                      <Grid container spacing={2} alignItems={'center'}>
                        <Grid size={5.5}>
                          <Show>
                            <Show.When isTrue={isAssetsPending || isLocationsLoading}>
                              <FormFieldSkeleton />
                            </Show.When>
                            <Show.Else>
                              <FormControl fullWidth error={Boolean(errors.asset_or_location_id)} required size="small">
                                <InputLabel id="asset_or_location_id-select-label">Location / Assets</InputLabel>
                                <Controller
                                  name="asset_or_location_id"
                                  control={control}
                                  render={({ field }) => (
                                    <Select
                                      labelId="asset_or_location_id-select-label"
                                      id="asset_or_location_id-select"
                                      {...field}
                                      variant="outlined"
                                      color="secondary"
                                      label="Location / Assets"
                                    >
                                      <ListSubheader
                                        sx={{
                                          fontWeight: 900,
                                          color: (theme) =>
                                            theme.palette.mode === 'dark' ? theme.palette.common.white : theme.palette.common.black
                                        }}
                                      >
                                        Assets
                                      </ListSubheader>
                                      {assets.map((item) => (
                                        <MenuItem key={item._id} value={item._id}>
                                          {item.assetName}
                                        </MenuItem>
                                      ))}

                                      <ListSubheader
                                        sx={{
                                          fontWeight: 900,
                                          color: (theme) =>
                                            theme.palette.mode === 'dark' ? theme.palette.common.white : theme.palette.common.black
                                        }}
                                      >
                                        Locations
                                      </ListSubheader>
                                      {locations.map((item) => (
                                        <MenuItem key={item._id} value={item._id}>
                                          {item.name}
                                        </MenuItem>
                                      ))}
                                    </Select>
                                  )}
                                />
                                <FormHelperText>{errors.asset_or_location_id ? errors.asset_or_location_id.message : ''}</FormHelperText>
                              </FormControl>
                            </Show.Else>
                          </Show>
                        </Grid>
                        <Grid size={5.5}>
                          <FormControl fullWidth error={Boolean(errors.asset_downtime)}>
                            <Controller
                              name="asset_downtime"
                              control={control}
                              render={({ field }) => (
                                <TextField
                                  size="small"
                                  error={Boolean(errors.asset_downtime)}
                                  required
                                  {...field}
                                  label="Downtime(In hours)"
                                  type="number"
                                  slotProps={{ htmlInput: { step: '0.01' } }}
                                  variant="outlined"
                                  color="secondary"
                                />
                              )}
                            />
                            {errors.asset_downtime && <FormHelperText>{errors.asset_downtime.message}</FormHelperText>}
                          </FormControl>
                        </Grid>
                        <Grid size={1} display={'flex'} alignItems={'center'}>
                          <Button
                            variant="outlined"
                            fullWidth
                            color="error"
                            disabled={setups.length <= 1}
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
                  <Button variant="outlined" startIcon={<IconPlus />} fullWidth onClick={() => appentSetups(setupsDefaultValue)}>
                    Add More
                  </Button>
                </Grid>
              </Grid>
            </Grid>
          </>
        )}
        {/* endregion */}
        {activeStep === 1 && (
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
                              <InputLabel id={`item-select-label-${index}`}>User</InputLabel>
                              <Controller
                                name={`.assignee.${index}.user_id`}
                                control={control}
                                render={({ field }) => (
                                  <Select
                                    required
                                    labelId={`user_id-select-label-${index}`}
                                    id={`user_id-select-${index}`}
                                    {...field}
                                    variant="outlined"
                                    color="secondary"
                                    label="User"
                                  >
                                    {users.map((item) => (
                                      <MenuItem key={item._id} value={item._id}>
                                        {item.userName}
                                      </MenuItem>
                                    ))}
                                  </Select>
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
                                  htmlInput: { step: 0.1 }
                                }}
                                id={`quantity-${index}`}
                                type="number"
                                {...field}
                                label="Hours"
                                variant="outlined"
                                color="secondary"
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
                  startIcon={<IconPlus />}
                  onClick={() =>
                    appentUsers({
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
                            <FormControl fullWidth error={Boolean(errors.items?.[index]?.item_id)} required size="small">
                              <InputLabel id={`item-select-label-${index}`}>Item</InputLabel>
                              <Controller
                                name={`items.${index}.item_id`}
                                control={control}
                                render={({ field }) => (
                                  <Select
                                    required
                                    labelId={`item-select-label-${index}`}
                                    id={`item-select-${index}`}
                                    {...field}
                                    variant="outlined"
                                    color="secondary"
                                    label="Item"
                                  >
                                    {itemsList.map((item) => (
                                      <MenuItem key={item._id} value={item._id}>
                                        {item.name}
                                      </MenuItem>
                                    ))}
                                  </Select>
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
                            render={({ field }) => (
                              <TextField
                                size="small"
                                id={`quantity-${index}`}
                                type="number"
                                {...field}
                                required
                                label="Required Quantity"
                                variant="outlined"
                                color="secondary"
                                helperText={errors.items?.[index]?.request_qty ? errors.items[index].request_qty.message : ''}
                              />
                            )}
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
                >
                  Add More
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
                  <ChipInputField size="small" id="standard-task_detail-type" name="task_detail" control={control} label="Tasks" />
                  <FormHelperText>{errors.task_detail ? errors.task_detail.message : ''}</FormHelperText>
                </FormControl>
              </Grid>
            </Grid>
          </Box>
        )}
        {activeStep === 4 && (
          <Box width={'100%'}>
            <Grid container spacing={2}>
              <Grid size={4}>
                <FormControl fullWidth error={Boolean(errors.recurrring)} required size="small">
                  <InputLabel id="status-select-label">Recurring</InputLabel>
                  <Controller
                    name="recurrring"
                    control={control}
                    render={({ field }) => (
                      <Select
                        required
                        labelId="recurrring-select-label"
                        id="recurrring-select"
                        {...field}
                        variant="outlined"
                        color="secondary"
                        label="Recurring"
                      >
                        <MenuItem value="Does not repeat">Does not repeat</MenuItem>
                        <MenuItem value="daily">Daily</MenuItem>
                        <MenuItem value="weekly">Weekly</MenuItem>
                        <MenuItem value="monthly">Monthly</MenuItem>
                        <MenuItem value="yearly">Yearly</MenuItem>
                      </Select>
                    )}
                  />
                  <FormHelperText>{errors.recurrring ? errors.recurrring.message : ''}</FormHelperText>
                </FormControl>
              </Grid>
              <Grid size={4}>
                <FormControl fullWidth>
                  <Controller
                    name="start_date"
                    control={control}
                    render={({ field }) => (
                      <DatePicker
                        disablePast
                        required
                        id="standard-start_date"
                        {...field}
                        label="Start Date"
                        variant="outlined"
                        color="secondary"
                        helperText={errors.start_date ? errors.start_date.message : ''}
                        slotProps={{
                          textField: {
                            size: 'small',
                            helperText: errors.start_date ? errors.start_date.message : '',
                            error: Boolean(errors.start_date)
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
                    name="end_date"
                    control={control}
                    render={({ field }) => (
                      <DatePicker
                        disablePast
                        required
                        id="standard-end_date"
                        {...field}
                        label="Start Date"
                        variant="outlined"
                        color="secondary"
                        helperText={errors.end_date ? errors.end_date.message : ''}
                        slotProps={{
                          textField: {
                            size: 'small',
                            helperText: errors.end_date ? errors.end_date.message : '',
                            error: Boolean(errors.end_date)
                          }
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
                        <WeekDaysSelector />
                        <FormHelperText>Repeats every week on Monday after completion of this Work Order.</FormHelperText>
                      </FormControl>
                    </Grid>
                  </Show.When>
                  <Show.When isTrue={recurrringValue === 'daily'}>
                    <Grid size={12}>
                      <FormControl>
                        <WeekDaysSelector defaultSelected={['mon', 'tue', 'fri', 'wed', 'thu', 'sat', 'sun']} />
                        <FormHelperText>Repeats every day after completion of this Work Order.</FormHelperText>
                      </FormControl>
                    </Grid>
                  </Show.When>
                  <Show.When isTrue={recurrringValue === 'monthly'}>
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
                  </Show.When>
                  <Show.When isTrue={recurrringValue === 'yearly'}>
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
                  </Show.When>
                </Show>
              </Grid>
              <Grid size={12}>
                <InputLabel>Priority</InputLabel>
                <FormControl fullWidth>
                  <Controller
                    name="priority"
                    control={control}
                    defaultValue="none" // Set the default value as needed
                    render={({ field: { onChange, value } }) => (
                      <ToggleButtonGroup
                        exclusive
                        aria-label="priority"
                        value={value}
                        onChange={(_, newValue) => onChange(newValue)}
                        fullWidth
                      >
                        <ToggleButton value="none" aria-label="none" disableRipple color="primary">
                          None
                        </ToggleButton>
                        <ToggleButton value="low" aria-label="low" disableRipple color="success">
                          Low
                        </ToggleButton>
                        <ToggleButton value="medium" aria-label="medium" disableRipple color="warning">
                          Medium
                        </ToggleButton>
                        <ToggleButton value="high" aria-label="high" disableRipple color="error">
                          High
                        </ToggleButton>
                      </ToggleButtonGroup>
                    )}
                  />
                  {errors.priority && <FormHelperText color="error">{errors.priority.message}</FormHelperText>}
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
