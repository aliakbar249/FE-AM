import React from 'react';
import { toast } from 'sonner';
import { useMutation } from '@tanstack/react-query';

import MinimalHeader from 'layouts/minimal/header';
import Form from './form';
import useBack from 'hooks/useBack';
import { addType } from 'services/type';

const AddTypes = () => {
  const handleBack = useBack();
  const { mutate: submit, isPending } = useMutation({
    mutationFn: async (body) => {
      return await addType(body);
    },
    onSuccess: (response) => {
      console.log(response);
      toast.success('Type created successfully');
      handleBack();
    }
  });
  return (
    <Form onSubmit={submit} onCancel={handleBack} isPending={isPending}>
      <MinimalHeader heading={'Add Type'} onClose={handleBack} createBtnCaption="Create Type" />
    </Form>
  );
};

export default AddTypes;
