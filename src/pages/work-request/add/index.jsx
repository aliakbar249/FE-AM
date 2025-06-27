import React from 'react';
import { toast } from 'sonner';
import { useMutation } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';

// @project
import MinimalHeader from 'layouts/minimal/header';
import Form from './form';
import useBack from 'hooks/useBack';
import MainCard from 'components/main-card';
import { invalidateCache as invalidateWorkRequestCache, fetchWorkRequests } from 'features/work-request/workRequestSlice';
import { addWorkRequest } from 'services/work-request-configuration';
import useActiveAssets from 'hooks/data-hooks/useAssets';

const AddWorkRequest = () => {
  const dispatch = useDispatch();
  const handleBack = useBack();
  const { id } = useParams();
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

  return (
    <MainCard header={<MinimalHeader heading={id ? 'Edit Work Request' : 'Add Work Request'} onClose={handleBack} />}>
      <Form
        onSubmit={submit}
        onCancel={handleBack}
        isPending={isSubmitting}
        assets={assets}
        isAssetsPending={isAssetsPending}
        id={id}
      />
    </MainCard>
  );
};

export default AddWorkRequest;
