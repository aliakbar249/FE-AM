import React from 'react';

// @mui
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Avatar from 'components/mui/avatar';
import Typography from '@mui/material/Typography';

// @icons
import { IconCalendarDue } from '@tabler/icons-react';

const PMScheduleToday = () => {
  return (
    <Card>
      <CardContent>
        <Avatar color="error">
          <IconCalendarDue />
        </Avatar>
        <Typography color="textSecondary" my={2} fontWeight={600}>
          PM Schedule Today
        </Typography>
        <Typography variant="h3" component={'p'}>
          237
        </Typography>
      </CardContent>
    </Card>
  );
};

export default PMScheduleToday;
