import React, { useState } from 'react';
import { toast } from 'sonner';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';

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

const AddStatus = () => {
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
  const { mutate: submit, isPending: isFileUploading } = useMutation({
    mutationFn: async (body) => {
      console.log(body);
      setOverallPayload(body);
      let firstResponse;
      let secondResponse;
      if (assetImage) {
        firstResponse = await fileUploadSingle(assetImage, bucketName.assets);
      }
      if (assetAttachments.length > 0) {
        secondResponse = await fileUploadMultiple(assetAttachments, bucketName.assets);
      }
      console.log(firstResponse, secondResponse);
      return { firstResponse, secondResponse };
    },
    onSuccess: (response) => {
      console.log('imageresponse', response);
      saveAsset(response);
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
      console.log('addAsset', response);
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
      console.log(response);
      return response;
    },
    onSuccess: (response) => {
      console.log('uploadSpareParts', response);
      success();
    }
  });
  const success = () => {
    toast.success(`Status ${id ? 'edited' : 'created'} successfully`);
    handleBack();
  };
  // Error handling for the query
  if (isError) {
    return (
      <div>
        <MinimalHeader heading={'Add Asset'} onClose={handleBack} />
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
    <Form
      onSubmit={submit}
      onCancel={handleBack}
      isPending={isFileUploading || isAssetPending || isSparePartsUploading}
      assetImage={assetImage}
      assetAttachments={assetAttachments}
      setAssetAttachments={setAssetAttachments}
      setAssetImage={setAssetImage}
      editObject={editObject}
    >
      <MinimalHeader heading={id ? 'Edit Asset' : 'Add Asset'} onClose={handleBack} />
    </Form>
  );
};

export default AddStatus;
