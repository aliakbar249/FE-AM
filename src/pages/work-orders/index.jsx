import React from 'react';

// @mui
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';

// @project
import { Heading } from 'components/heading';
import Filters from './filters';

// @icon
import { IconPlus } from '@tabler/icons-react';
import Table from './table';

const WorkOrders = () => {
  return (
    <div>
      <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
        <Heading>
          Work Orders{' '}
          <Typography component={'span'} variant="subtitle1" color="primary">
            (2 of 2 Work Orders)
          </Typography>
        </Heading>
        <Button variant="contained" startIcon={<IconPlus />}>
          Work Order
        </Button>
      </Stack>
      <Stack mt={2}>
        <Card>
          <CardHeader subheader="Filters" />
          <CardContent>
            <Filters />
          </CardContent>
          <Divider />
          {/* <CardContent> */}
          <Table />
          {/* </CardContent> */}
        </Card>
      </Stack>
    </div>
  );
};

export default WorkOrders;
