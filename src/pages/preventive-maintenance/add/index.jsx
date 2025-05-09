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
import { addPreventiveMaintenance, getPreventiveMaintenance } from 'services/pm';
import useActiveLocations from 'hooks/data-hooks/useLocation';
import useActiveAssets from 'hooks/data-hooks/useAssets';
import MainCard from 'components/main-card';
import { getPayloadDate } from 'utils/date-formatter';
import { invalidateCache, fetchPreventiveMaintenance } from 'features/preventive-maintenance/preventiveMaintenanceSlice';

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
    queryKey: ['preventive_maintenance_edit', id],
    queryFn: async () => {
      return await getPreventiveMaintenance(id);
    },
    enabled: !!id
  });

  const { mutate: submit, isPending } = useMutation({
    mutationFn: async (body) => {
      body.location_asset_detail = body.location_asset_detail.map((detail) => {
        const assetExists = assets.some((asset) => asset._id === detail.asset_or_location_id);
        const locationExists = locations.some((location) => location._id === detail.asset_or_location_id);
        let flag;
        if (assetExists) {
          flag = '0';
        }
        if (locationExists) {
          flag = '1';
        }
        return { ...detail, workorder_against_asset_or_location: flag };
      });
      if (!body.jp_id) {
        body.procedures = body.procedures.map((item) => ({ task: item }));
      }
      body.start_date = getPayloadDate(body.start_date);
      body.end_date = getPayloadDate(body.end_date);
      return await addPreventiveMaintenance(body);
    },
    onSuccess: () => {
      // Invalidate cache and refetch data
      dispatch(invalidateCache());
      dispatch(fetchPreventiveMaintenance());
      toast.success(`Preventive Maintenance ${id ? 'edited' : 'created'} successfully`);
      handleBack();
    }
  });

  // Error handling for the query
  if (isError) {
    return (
      <div>
        <MinimalHeader heading={'Add Preventive Maintenance'} onClose={handleBack} />
        <p>Error fetching type data: {error.message}</p>
        <button onClick={handleBack}>Go Back</button>
      </div>
    );
  }

  // Loading state
  if (isLoading) {
    return (
      <div>
        <MinimalHeader heading={'Edit Preventive Maintenance'} onClose={handleBack} />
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
    <MainCard header={<MinimalHeader heading={id ? 'Edit Preventive Maintenance' : 'Create Preventive Maintenance'} onClose={handleBack} />}>
      <Form onSubmit={submit} onCancel={handleBack} isPending={isPending} editObject={editObject} />
    </MainCard>
  );
};

export default AddStore;
