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
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Box from '@mui/material/Box';
import ListSubheader from '@mui/material/ListSubheader';

// @project
import LoadButton from 'components/load-button';
import Show from 'components/utils/show';
import FormFieldSkeleton from 'components/form-fields/form-field-skeleton';
import useActiveLocations from 'hooks/data-hooks/useLocation';
import useActiveAssets from 'hooks/data-hooks/useAssets';
import useActiveUsers from 'hooks/data-hooks/useUsers';

// @icons
import { IconTrash, IconPlus } from '@tabler/icons-react';
import useItems from 'hooks/data-hooks/useItems';
import ChipInputField from 'components/form-fields/chip-inputfield';
import moment from 'moment';

// ============================|| Add Type ||============================ //
const validationSchema = Yup.object().shape({
  title: Yup.string().required('Title is required'),
  recurrring: Yup.string().required('recurrring is required'),
  calender: Yup.string().required('Date is required'),
  workorder_no: Yup.string().required('Work Order is required'),
  safety_precaution: Yup.string().required('Safety is required'),
  asset_or_location_id: Yup.string().required('Asset or Location is required'),
  asset_downtime: Yup.number()
    .typeError('Must be a number')
    .positive('Must be a positive number')
    .test('is-decimal', 'Must be a valid decimal value', (value) => (value ? /^\d+(\.\d{1,2})?$/.test(value) : true))
    .required('Asset Downtime is required'),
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

const defaultValues = {
  title: '',
  workorder_no: '',
  safety_precaution: '',
  asset_or_location_id: '',
  asset_downtime: '0.0',
  assignee: [
    {
      user_id: '',
      alloted_assignee_hours: 0.0
    }
  ],
  items: [
    {
      item_id: '',
      request_qty: 0.0
    }
  ],
  status: 'active',
  task_detail: [],
  calender: moment().format('dddd, MMMM DD'),
  recurrring: ''
};

const Form = ({ onSubmit, isPending, editObject, children }) => {
  const { data: locations, isPending: isLocationsLoading } = useActiveLocations();
  const { data: assets, isPending: isAssetsPending } = useActiveAssets();
  const { data: users, isPending: isUsersLoading } = useActiveUsers();
  const { data: itemsList, isPending: isItemsLoading } = useItems();

  const {
    control,
    handleSubmit,
    formState: { errors },
    // clearErrors,
    watch
    // trigger
  } = useForm({
    defaultValues: defaultValues,
    resolver: yupResolver(validationSchema)
  });

  const [activeStep, setActiveStep] = React.useState(0);
  const steps = ['Setup', 'Assignee(s)', 'Item(s)', 'Task(s)', 'Scheduling'];

  const isLastStep = activeStep === steps.length - 1;

  const handleNext = async () => {
    // // Define the current step fields
    // const currentStepFields = getCurrentStepFields(activeStep);
    // // Trigger validation for only the current step's fields
    // const isValid = await trigger(currentStepFields);
    // if (isValid) {
    //   // Move to the next step if valid
    //   clearErrors();
    // }
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  // const getCurrentStepFields = (step) => {
  //   switch (step) {
  //     case 0:
  //       return ['title', 'workorder_no', 'safety_precaution', 'asset_or_location_id', 'asset_downtime'];
  //     case 1:
  //       return ['assignee'];
  //     case 2:
  //       return ['items'];
  //     case 3:
  //       return ['task_detail'];
  //     default:
  //       return [];
  //   }
  // };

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

  // const {
  //   fields: locations_assets,
  //   append: appentLocationAssets,
  //   remove: removeLocationAssets
  // } = useFieldArray({
  //   control,
  //   name: 'locations_assets'
  // });

  return (
    <Stack component={'form'} noValidate onSubmit={handleSubmit(onSubmit)} height={'100vh'}>
      {children}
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
      <Stack alignItems={'center'} justifyContent={'center'}>
        <Card sx={{ width: '100%', maxWidth: 'md' }}>
          <CardContent>
            <Grid container spacing={2}>
              {activeStep === 0 && (
                <>
                  <Grid size={6}>
                    <FormControl fullWidth error={Boolean(errors.workorder_no)}>
                      <Controller
                        name="workorder_no"
                        control={control}
                        render={({ field }) => (
                          <TextField
                            required
                            error={Boolean(errors.workorder_no)}
                            id="standard-workorder_no-type"
                            type="text"
                            {...field}
                            label="Work Order No."
                            variant="outlined"
                            color="secondary"
                            helperText={errors.workorder_no ? errors.workorder_no.message : ''}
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
                    <FormControl fullWidth error={Boolean(errors.title)}>
                      <Controller
                        name="title"
                        control={control}
                        render={({ field }) => (
                          <TextField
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
                  <Grid size={6}>
                    <Show>
                      <Show.When isTrue={isAssetsPending || isLocationsLoading}>
                        <FormFieldSkeleton />
                      </Show.When>
                      <Show.Else>
                        <FormControl fullWidth error={Boolean(errors.asset_or_location_id)} required>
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
                  <Grid size={6}>
                    <FormControl fullWidth error={Boolean(errors.asset_downtime)}>
                      <Controller
                        name="asset_downtime"
                        control={control}
                        render={({ field }) => (
                          <TextField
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
                  <Grid size={12}>
                    <Button variant="outlined" startIcon={<IconPlus />} fullWidth>
                      Add More
                    </Button>
                  </Grid>
                </>
              )}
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
                                  <FormControl fullWidth error={Boolean(errors.assignee?.[index]?.user_id)} required>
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
                              <Button
                                variant="outlined"
                                color="error"
                                disabled={assigneeListValue.length <= 1}
                                onClick={() => remove(index)}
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
                                  <FormControl fullWidth error={Boolean(errors.items?.[index]?.item_id)} required>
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
                                  render={({ field }) => (
                                    <TextField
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
                              <Button
                                variant="outlined"
                                color="error"
                                disabled={itemsListValue.length <= 1}
                                onClick={() => removeItems(index)}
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
                        <ChipInputField id="standard-task_detail-type" name="task_detail" control={control} label="Tasks" />
                        <FormHelperText>{errors.task_detail ? errors.task_detail.message : ''}</FormHelperText>
                      </FormControl>
                    </Grid>
                  </Grid>
                </Box>
              )}
              {activeStep === 4 && (
                <Box width={'100%'}>
                  <Grid container spacing={2}>
                    <Grid size={6}>
                      <FormControl fullWidth error={Boolean(errors.calender)}>
                        <Controller
                          name="calender"
                          control={control}
                          render={({ field }) => (
                            <TextField
                              required
                              error={Boolean(errors.calender)}
                              id="standard-calender-type"
                              type="text"
                              {...field}
                              label="Calender"
                              variant="outlined"
                              color="secondary"
                              helperText={errors.calender ? errors.calender.message : ''}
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
                      <FormControl fullWidth error={Boolean(errors.recurrring)} required>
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
                              <MenuItem value="Daily">Daily</MenuItem>
                              <MenuItem value="Every week day(mon-fri)">Every week day(mon-fri)</MenuItem>
                              <MenuItem value="Weekly">Weekly</MenuItem>
                              <MenuItem value="WeeklyOn (Wednesday)">Weekly on Wednesday</MenuItem>
                              <MenuItem value="Monthly on the first Wednesday">Monthly on the first Wednesday</MenuItem>
                              <MenuItem value="Annually on October 2">Annually on October 2</MenuItem>
                              <MenuItem value="Custom">Custom</MenuItem>
                            </Select>
                          )}
                        />
                        <FormHelperText>{errors.recurrring ? errors.recurrring.message : ''}</FormHelperText>
                      </FormControl>
                    </Grid>
                  </Grid>
                </Box>
              )}
              <Grid size={12}>
                <Stack direction={'row'} justifyContent={'space-between'} mt={2}>
                  <Button disabled={activeStep === 0} onClick={handleBack}>
                    Back
                  </Button>
                  {isLastStep ? (
                    <LoadButton variant="contained" disabled={isPending} isLoading={isPending} type="submit">
                      {editObject ? 'Save Work Order' : 'Create Work Order'}
                    </LoadButton>
                  ) : (
                    <Button variant="contained" onClick={handleNext}>
                      Next
                    </Button>
                  )}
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
