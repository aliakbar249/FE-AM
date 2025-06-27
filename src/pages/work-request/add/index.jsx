import React, { useState } from 'react';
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
import { addAsset, getAsset, addAssetSparePart } from 'services/assets';
import { fileUploadSingle, fileUploadMultiple } from 'services/attachment';
import { bucketName } from 'config';
import { clearPayload } from 'utils/cleanPayload';
import MainCard from 'components/main-card';
import { invalidateCache as invalidateWorkRequestCache, fetchWorkRequests } from 'features/work-request/workRequestSlice';
import { addWorkRequest } from 'services/work-request-configuration';
import useActiveAssets from 'hooks/data-hooks/useAssets';

const AddStatus = () => {
  const dispatch = useDispatch();
  const handleBack = useBack();
  const { id } = useParams();
  const [assetImage, setAssetImage] = useState(null);
  const [assetAttachments, setAssetAttachments] = useState([]);
  const [overallPayload, setOverallPayload] = useState();
  const {
    data: editObject,
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ['asset_edit', id],
    queryFn: async () => {
      return await getAsset(id);
    },
    enabled: !!id
  });
  const { data: assets, isPending: isAssetsPending } = useActiveAssets();
  const { mutate: submit, isPending: isSubmitting } = useMutation({
    mutationFn: async (body) => {
      return await addWorkRequest(body);
    },
    onSuccess: () => {
      dispatch(invalidateWorkRequestCache());
      dispatch(fetchWorkRequests());
      toast.success('Work request created successfully');
      handleBack();
    },
    onError: (error) => {
      toast.error('Failed to create work request');
    }
  });

  const { mutate: saveAsset, isPending: isAssetPending } = useMutation({
    mutationFn: async (body) => {
      const data = overallPayload.items;
      delete overallPayload.items;
      const payload = { ...overallPayload };
      payload.specification = JSON.stringify(overallPayload.specification);
      payload.assetAttachments = JSON.stringify(body.secondResponse);
      payload.assetImage = body.firstResponse;
      const response = await addAsset(payload);
      return { response, data };
    },
    onSuccess: (response) => {
      if (!response.data || response?.data[0]?.itemId === '' || response.data.length === 0) {
        success();
      }
      uploadSpareParts(response);
    }
  });

  const { mutate: uploadSpareParts, isPending: isSparePartsUploading } = useMutation({
    mutationFn: async (body) => {
      const data = body.data.map((item) => ({ ...item, assetId: body.response, status: 'active' }));
      const response = await addAssetSparePart(clearPayload({ data }));
      return response;
    },
    onSuccess: () => {
      success();
    }
  });
  const success = () => {
    // Invalidate cache and refetch data
    dispatch(invalidWorkRequestCache());
    dispatch(fetchWorkRequests());
    toast.success(`Asset ${id ? 'edited' : 'created'} successfully`);
    handleBack();
  };
  // Error handling for the query
  if (isError) {
    return (
      <div>
        <MinimalHeader heading={'Add Work Request'} onClose={handleBack} />
        <p>Error fetching type data: {error.message}</p>
        <button onClick={handleBack}>Go Back</button>
      </div>
    );
  }

  // Loading state
  if (isLoading) {
    return (
      <div>
        <MinimalHeader heading={'Edit Asset'} onClose={handleBack} />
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
    <MainCard header={<MinimalHeader heading={id ? 'Edit Work Request' : 'Add Work Request'} onClose={handleBack} />}>
      <Form
        onSubmit={submit}
        onCancel={handleBack}
        isPending={isSubmitting}
        assets={assets}
        isAssetsPending={isAssetsPending}
      />
    </MainCard>
  );
};

export default AddStatus;
