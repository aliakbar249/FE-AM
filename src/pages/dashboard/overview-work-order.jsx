import React from 'react';

// @mui
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Avatar from 'components/mui/avatar';
import Typography from '@mui/material/Typography';

// @icons
import { IconLiveView } from '@tabler/icons-react';

const OverviewWorkOrder = () => {
  return (
    <Card>
      <CardContent>
        <Avatar color="info">
          <IconLiveView />
        </Avatar>
        <Typography color="textSecondary" my={2} fontWeight={600}>
          Overview Work Orders
        </Typography>
        <Typography variant="h3" component={'p'}>
          105
        </Typography>
      </CardContent>
    </Card>
  );
};

export default OverviewWorkOrder;
