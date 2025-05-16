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
import { addLocation, putLocation, getLocation } from 'services/location';
import MainCard from 'components/main-card';
import { invalidateCache, fetchLocations } from 'features/locations/locationsSlice';

const AddTypes = () => {
  const dispatch = useDispatch();
  const handleBack = useBack();
  const { id } = useParams();

  const {
    data: editObject,
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ['location_edit', id],
    queryFn: async () => {
      return await getLocation(id);
    },
    enabled: !!id
  });

  const { mutate: submit, isPending } = useMutation({
    mutationFn: async (body) => {
      if (id) {
        return await putLocation(id, body);
      }
      return await addLocation(body);
    },
    onSuccess: () => {
      // Invalidate cache and refetch locations data
      dispatch(invalidateCache());
      dispatch(fetchLocations());
      
      toast.success(`Location ${id ? 'edited' : 'created'} successfully`);
      handleBack();
    }
  });

  // Error handling for the query
  if (isError) {
    return (
      <div>
        <MinimalHeader heading={'Add Location'} onClose={handleBack} createBtnCaption="Create Location" />
        <p>Error fetching location data: {error.message}</p>
        <button onClick={handleBack}>Go Back</button>
      </div>
    );
  }

  // Loading state
  if (isLoading) {
    return (
      <div>
        <MinimalHeader heading={'Edit Location'} onClose={handleBack} />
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
    <MainCard header={<MinimalHeader heading={id ? 'Edit Location' : 'Add Location'} onClose={handleBack} />}>
      <Form onSubmit={submit} onCancel={handleBack} isPending={isPending} editObject={editObject} />
    </MainCard>
  );
};

export default AddTypes;
