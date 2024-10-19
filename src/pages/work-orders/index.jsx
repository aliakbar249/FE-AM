import React from 'react';
import { useNavigate } from 'react-router-dom';

// @mui
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
// import CardContent from '@mui/material/CardContent';
// import CardHeader from '@mui/material/CardHeader';
// import Divider from '@mui/material/Divider';

// @project
import { Heading } from 'components/heading';
// import Filters from './filters';
// import Table from './table';
import { work_add } from 'layouts/navigation';
import WorkOrderProvider from './context';
import CalenderView from './calender';
import Show from 'components/utils/show';

// @icon
import { IconPlus } from '@tabler/icons-react';

const WorkOrders = () => {
  const navigate = useNavigate();

  const openCreateForm = () => {
    navigate(`${work_add.parent.path + work_add.path}`);
  };

  return (
    <WorkOrderProvider>
      <div>
        <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
          <Heading>
            Work Orders{' '}
            <Show.When isTrue={false}>
              <Typography component={'span'} variant="subtitle1" color="primary">
                (2 of 2 Work Orders)
              </Typography>
            </Show.When>
          </Heading>
          <Button variant="contained" startIcon={<IconPlus />} onClick={openCreateForm}>
            Work Order
          </Button>
        </Stack>
        <Stack mt={2}>
          <Card>
            {/* <CardHeader subheader="Filters" />
            <CardContent>
              <Filters />
            </CardContent>
            <Divider /> */}
            {/* <Table /> */}
          </Card>
          <CalenderView />
        </Stack>
      </div>
    </WorkOrderProvider>
  );
};

export default WorkOrders;
