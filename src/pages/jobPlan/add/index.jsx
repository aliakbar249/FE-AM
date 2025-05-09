import React from 'react';
import { toast } from 'sonner';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { invalidateCache, fetchJobPlans } from 'features/jobPlan/jobPlanSlice';

// @mui
import Stack from '@mui/material/Stack';
import Skeleton from '@mui/material/Skeleton';
import Grid from '@mui/material/Grid2';
import { CardContent, Card } from '@mui/material';

// @project
import MinimalHeader from 'layouts/minimal/header';
import useBack from 'hooks/useBack';
import MainCard from 'components/main-card';
import { addJobPlans, getJobPlan } from 'services/job-plan';
import JobPlanPage from './form';

const AddStore = () => {
  const handleBack = useBack();
  const { id } = useParams();
  const dispatch = useDispatch();

  const {
    data: editObject,
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ['work_order_edit', id],
    queryFn: async () => {
      return await getJobPlan(id);
    },
    enabled: !!id
  });

  const { mutate: submit, isPending } = useMutation({
    mutationFn: async (body) => {
      console.log('Submitting Job Plan:', body);

      const formattedBody = {
        ...body,
        procedures: body.procedures.map((item) => ({ task: item })),
        items: body.items.map((item) => ({
          item_id: item.item_id, // ✅ Extracts values directly
          request_qty: item.request_qty
        })),
        assignees: body.assignees.map(({ user_id, alloted_assignee_hours }) => ({
          user_id,
          alloted_assignee_hours
        }))
      };

      return await addJobPlans(formattedBody);
    },
    onSuccess: () => {
      dispatch(invalidateCache());
      dispatch(fetchJobPlans());
      toast.success(`Job Plan ${id ? 'edited' : 'created'} successfully`);
      handleBack();
    }
  });

  if (isError) {
    return (
      <div>
        <MinimalHeader heading={'Add Job Plan'} onClose={handleBack} />
        <p>Error fetching job plan: {error.message}</p>
        <button onClick={handleBack}>Go Back</button>
      </div>
    );
  }

  // Loading state
  if (isLoading) {
    return (
      <div>
        <MinimalHeader heading={'Edit Job Plan'} onClose={handleBack} />
        <Stack justifyContent={'center'} alignItems={'center'} height={'calc(100vh - 82px)'}>
          <Card sx={{ width: '100%', maxWidth: 'md' }}>
            <CardContent>
              <Grid container spacing={2}>
                {[...Array(5)].map((_, index) => (
                  <Grid key={index} size={index === 4 ? 12 : 6}>
                    <Skeleton variant="rectangular" animation="wave" height={50} sx={{ borderRadius: 1 }} />
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Stack>
      </div>
    );
  }

  return (
    <MainCard header={<MinimalHeader heading={id ? 'Edit Job Plan' : 'Create Job Plan'} onClose={handleBack} />}>
      <JobPlanPage onSubmit={submit} onCancel={handleBack} isPending={isPending} editObject={editObject} />
    </MainCard>
  );
};

export default AddStore;
