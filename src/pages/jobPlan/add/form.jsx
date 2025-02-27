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
  FormHelperText
} from '@mui/material';
import { IconTrash, IconPlus } from '@tabler/icons-react';
import Grid from '@mui/material/Grid2';
import ChipInputField from 'components/form-fields/chip-inputfield';

const defaultValues = {
  jp_no: '',
  jp_title: '',
  items: [{ item_id: '', request_qty: 0 }],
  assignees: [{}],
  procedures: [{}]
};

const validationSchema = yup.object({
  jp_no: yup.string().required('Job number is required'),
  jp_title: yup.string().required('Job title is required'),
  items: yup.array().of(
    yup.object({
      item_id: yup.string().required('Item ID is required'),
      request_qty: yup.number().required('Request quantity is required')
    })
  ),
  assignees: yup.array().of(
    yup.object({
      assignee_id: yup.string().required('Assignee ID is required')
    })
  ),
  procedures: yup.array().of(
    yup.object({
      procedure_id: yup.string().required('Procedure ID is required')
    })
  )
});

const steps = ['Setup', 'Assignee(s)', 'Task(s)'];

const JobPlanPage = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    clearErrors,
    trigger
  } = useForm({
    defaultValues,
    resolver: yupResolver(validationSchema),
    mode: 'onChange'
  });

  const {
    fields: items,
    append,
    remove
  } = useFieldArray({
    control,
    name: 'items'
  });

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
        return ['jp_no', 'jp_title'];
      case 1:
        return ['assignees'];
      case 2:
        return ['procedures'];
      default:
        return [];
    }
  };

  const onSubmit = (data) => {
    console.log('Job Plan Data:', data);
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
              <Stack direction="row" spacing={2}>
                <Controller
                  name="jp_no"
                  control={control}
                  render={({ field }) => (
                    <TextField {...field} label="Job Number" error={!!errors.jp_no} helperText={errors.jp_no?.message} fullWidth />
                  )}
                />
                <Controller
                  name="jp_title"
                  control={control}
                  render={({ field }) => (
                    <TextField {...field} label="Job Title" error={!!errors.jp_title} helperText={errors.jp_title?.message} fullWidth />
                  )}
                />
              </Stack>

              <Box width="100%">
                <Stack spacing={2}>
                  {items.map((item, index) => (
                    <Stack direction="row" spacing={2} key={item.id} alignItems="center">
                      <Controller
                        name={`items.${index}.item_id`}
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            label="Item"
                            error={!!errors.items?.[index]?.item_id}
                            helperText={errors.items?.[index]?.item_id?.message}
                            fullWidth
                          />
                        )}
                      />
                      <Controller
                        name={`items.${index}.request_qty`}
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            label="Required Quantity"
                            type="number"
                            error={!!errors.items?.[index]?.request_qty}
                            helperText={errors.items?.[index]?.request_qty?.message}
                            fullWidth
                          />
                        )}
                      />
                      <Button variant="outlined" color="error" onClick={() => remove(index)}>
                        <IconTrash />
                      </Button>
                    </Stack>
                  ))}
                  <Button variant="outlined" fullWidth startIcon={<IconPlus />} onClick={() => append({ item_id: '', request_qty: 0 })}>
                    Add More
                  </Button>
                </Stack>
              </Box>
            </Stack>
          )}
          {activeStep === 1 && (
            <Stack spacing={2} p={2}>
              <Box width="100%">
                <Stack spacing={2}>
                  {items.map((item, index) => (
                    <Stack direction="row" spacing={2} key={item.id} alignItems="center">
                      <FormControl fullWidth size="small" error={Boolean(errors.assignees?.[index]?.user_id)}>
                        <InputLabel id={`user_id-select-label-${index}`}>User</InputLabel>
                        <Controller
                          name={`assignees.${index}.user_id`}
                          control={control}
                          render={({ field }) => (
                            <Select {...field} labelId={`user_id-select-label-${index}`} variant="outlined" label="User">
                              <MenuItem value="user1">User 1</MenuItem>
                              <MenuItem value="user2">User 2</MenuItem>
                            </Select>
                          )}
                        />
                        <FormHelperText>{errors.assignees?.[index]?.user_id?.message}</FormHelperText>
                      </FormControl>
                      <Controller
                        name={`assignees.${index}.alloted_assignee_hours`}
                        control={control}
                        render={({ field }) => (
                          <TextField
                            {...field}
                            size="small"
                            type="number"
                            label="Hours"
                            variant="outlined"
                            sx={{ height: '45px' }}
                            error={Boolean(errors.assignees?.[index]?.alloted_assignee_hours)}
                            helperText={errors.assignees?.[index]?.alloted_assignee_hours?.message}
                            fullWidth
                          />
                        )}
                      />
                      <Button
                        variant="outlined"
                        color="error"
                        size="small"
                        sx={{ minWidth: '40px', height: '40px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                        onClick={() => remove(index)}
                      >
                        <IconTrash fontSize="small" />
                      </Button>
                    </Stack>
                  ))}
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<IconPlus />}
                    onClick={() => append({ user_id: '', alloted_assignee_hours: 0 })}
                  >
                    Add More
                  </Button>
                </Stack>
              </Box>
            </Stack>
          )}
          {activeStep === 2 && (
            <Box width={'100%'}>
              <Grid container>
                <Grid size={12}>
                  <FormControl fullWidth error={Boolean(errors.procedures)}>
                    <ChipInputField size="small" id="standard-procedures-type" name="procedures" control={control} label="Tasks" />
                    <FormHelperText>{errors.procedures ? errors.procedures.message : ''}</FormHelperText>
                  </FormControl>
                </Grid>
              </Grid>
            </Box>
          )}

          <Stack direction="row" spacing={2} justifyContent="flex-end" p={2}>
            {activeStep > 0 && <Button onClick={handleBack}>Back</Button>}
            <Button variant="contained" onClick={isLastStep ? handleSubmit(onSubmit) : handleNext}>
              {isLastStep ? 'Submit' : 'Next'}
            </Button>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default JobPlanPage;
