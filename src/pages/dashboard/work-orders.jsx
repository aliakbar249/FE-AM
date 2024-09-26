import React from 'react';

// @mui
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Avatar from 'components/mui/avatar';
import Typography from '@mui/material/Typography';

// @icons
import { IconShovelPitchforks } from '@tabler/icons-react';

const WorkOrder = () => {
  return (
    <Card>
      <CardContent>
        <Avatar color="warning">
          <IconShovelPitchforks />
        </Avatar>
        <Typography color="textSecondary" my={2} fontWeight={600}>
          Work Orders due Today
        </Typography>
        <Typography variant="h3" component={'p'}>
          65
        </Typography>
      </CardContent>
    </Card>
  );
};

export default WorkOrder;
