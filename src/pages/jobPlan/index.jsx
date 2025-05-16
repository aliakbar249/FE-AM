import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// @mui
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';

// @redux
import { useDispatch } from 'react-redux';
import { fetchJobPlans } from 'features/jobPlan/jobPlanSlice';

// @project
import { Heading } from 'components/heading';
import Table from './table';
import { jobplan_add } from 'layouts/navigation';
import Show from 'components/utils/show';

// @icon
import { IconPlus } from '@tabler/icons-react';

const WorkOrders = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const openCreateForm = () => {
    navigate(`${jobplan_add.parent.path + jobplan_add.path}`);
  };

  // Fetch job plan data on mount
  useEffect(() => {
    dispatch(fetchJobPlans());
  }, [dispatch]);

  return (
    <div>
      <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
        <Heading>
          Job Plans
          <Show.When isTrue={false}>
            <Typography component={'span'} variant="subtitle1" color="primary">
              (2 of 2 Job Plans)
            </Typography>
          </Show.When>
        </Heading>
        <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
          Job Plan
        </Button>
      </Stack>
      <Stack mt={2}>
        <Card>
          <Table />
        </Card>
      </Stack>
    </div>
  );
};

export default WorkOrders;