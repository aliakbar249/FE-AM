import React from 'react';
import { toast } from 'sonner';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';

// @mui
import Stack from '@mui/material/Stack';
import Skeleton from '@mui/material/Skeleton';
import Grid from '@mui/material/Grid2';
import { CardContent, Card } from '@mui/material';

// @project
import MinimalHeader from 'layouts/minimal/header';
import Form from './form';
import useBack from 'hooks/useBack';
import { addWorkOrder, getWorkOrder } from 'services/work-order';
import useActiveLocations from 'hooks/data-hooks/useLocation';
import useActiveAssets from 'hooks/data-hooks/useAssets';
import MainCard from 'components/main-card';
import { getPayloadDate } from 'utils/date-formatter';
import { invalidateCache, fetchWorkOrders } from 'features/workOrders/workOrdersSlice';

const AddStore = () => {
  const dispatch = useDispatch();
  const handleBack = useBack();
  const { id } = useParams();
  const { data: locations } = useActiveLocations();
  const { data: assets } = useActiveAssets();

  const {
    data: editObject,
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ['work_order_edit', id],
    queryFn: async () => {
      return await getWorkOrder(id);
    },
    enabled: !!id
  });

  const { mutate: submit, isPending } = useMutation({
    mutationFn: async (body) => {
      console.log('Final body before submission:', JSON.stringify(body, null, 2));

      const assetExists = assets.some((asset) => asset._id === body.asset_or_location_id);
      const locationExists = locations.some((location) => location._id === body.asset_or_location_id);
      if (assetExists) {
        body.workorder_against_asset_or_location = '0';
      }
      if (locationExists) {
        body.workorder_against_asset_or_location = '1';
      }
      if (!body.jp_id) {
        body.task_detail = body.task_detail.map((item) => ({ task: item }));
      }
      body.status = 'pending';
      body.due_date = getPayloadDate(body.due_date);
      return await addWorkOrder(body);
    },
    onSuccess: () => {
      // Invalidate cache and refetch data
      dispatch(invalidateCache());
      dispatch(fetchWorkOrders());
      toast.success(`Work Order ${id ? 'edited' : 'created'} successfully`);
      handleBack();
    }
  });

  // Error handling for the query
  if (isError) {
    return (
      <div>
        <MinimalHeader heading={'Add Work Order'} onClose={handleBack} />
        <p>Error fetching type data: {error.message}</p>
        <button onClick={handleBack}>Go Back</button>
      </div>
    );
  }

  // Loading state
  if (isLoading) {
    return (
      <div>
        <MinimalHeader heading={'Edit Work Order'} onClose={handleBack} />
        <Stack justifyContent={'center'} alignItems={'center'} height={'calc(100vh - 82px)'}>
          <Card sx={{ width: '100%', maxWidth: 'md' }}>
            <CardContent>
              <Grid container spacing={2}>
                <Grid size={6}>
                  <Skeleton variant="rectangular" animation="wave" height={50} sx={{ borderRadius: 1 }} />
                </Grid>
                <Grid size={6}>
                  <Skeleton variant="rectangular" animation="wave" height={50} sx={{ borderRadius: 1 }} />
                </Grid>
                <Grid size={6}>
                  <Skeleton variant="rectangular" animation="wave" height={50} sx={{ borderRadius: 1 }} />
                </Grid>
                <Grid size={6}>
                  <Skeleton variant="rectangular" animation="wave" height={50} sx={{ borderRadius: 1 }} />
                </Grid>
                <Grid size={12}>
                  <Skeleton variant="rectangular" animation="wave" height={50} sx={{ borderRadius: 1 }} />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Stack>
      </div>
    );
  }

  return (
    <MainCard header={<MinimalHeader heading={id ? 'Edit Work Order' : 'Create Work Order'} onClose={handleBack} />}>
      <Form onSubmit={submit} onCancel={handleBack} isPending={isPending} editObject={editObject} />
    </MainCard>
  );
};

export default AddStore;
