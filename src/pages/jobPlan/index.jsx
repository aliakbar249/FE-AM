import React from 'react';
import { useNavigate } from 'react-router-dom';

// @mui
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';

// @project
import { Heading } from 'components/heading';
import Table from './table';
import { jobplan_add } from 'layouts/navigation';
import WorkOrderProvider from './context';
import Show from 'components/utils/show';

// @icon
import { IconPlus } from '@tabler/icons-react';

const WorkOrders = () => {
  const navigate = useNavigate();

  const openCreateForm = () => {
    navigate(`${jobplan_add.parent.path + jobplan_add.path}`);
  };

  return (
    <WorkOrderProvider>
      <div>
        <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
          <Heading>
            Job Plans dsfwdf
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
            {/* <CardHeader subheader="Filters" />
            <CardContent>
              <Filters />
            </CardContent>
            <Divider /> */}
            <Table />
          </Card>
        </Stack>
      </div>
    </WorkOrderProvider>
  );
};

export default WorkOrders;
