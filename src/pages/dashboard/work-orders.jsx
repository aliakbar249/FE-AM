import React from 'react';
import { useNavigate } from 'react-router-dom';

// @mui
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Avatar from 'components/mui/avatar';
import Typography from '@mui/material/Typography';

// @icons
import { IconBriefcase2 } from '@tabler/icons-react';

const WorkOrder = () => {
  const navigate = useNavigate();

  return (
    <Card onClick={() => navigate('/reportingcharts')} style={{ cursor: 'pointer' }}>
      <CardContent>
        <Avatar color="warning">
          <IconBriefcase2 />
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
