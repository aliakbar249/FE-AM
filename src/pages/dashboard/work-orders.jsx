import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Avatar from 'components/mui/avatar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { IconBriefcase2 } from '@tabler/icons-react';

const WorkOrder = ({ workOrders, loading }) => {
  const navigate = useNavigate();

  const totalCreated = workOrders.length;
  const totalCompleted = workOrders.filter((order) => order.status === 'completed').length;
  const totalPending = workOrders.filter((order) => order.status === 'pending').length;

  const handleNavigate = () => {
    navigate('/reportingcharts', { state: { workOrders } });
  };

  return (
    <Card onClick={handleNavigate} sx={{ cursor: 'pointer', height: 208 }}>
      <CardContent>
        <Avatar color="warning">
          <IconBriefcase2 />
        </Avatar>
        <Typography color="textSecondary" my={2} fontWeight={600}>
          Work Orders Summary
        </Typography>

        {/* Titles (Single Line) */}
        <Box display="flex" gap={8}>
          <Typography variant="h6" component="p" color="textSecondary">
            Total
          </Typography>
          <Typography variant="h6" component="p" color="textSecondary">
            Completed
          </Typography>
          <Typography variant="h6" component="p" color="textSecondary">
            Pending
          </Typography>
        </Box>

        {/* Values (Single Line Below) */}
        <Box display="flex" gap={14}>
          <Typography variant="h4" component="p">
            {loading ? '...' : totalCreated}
          </Typography>
          <Typography variant="h4" component="p">
            {loading ? '...' : totalCompleted}
          </Typography>
          <Typography variant="h4" component="p">
            {loading ? '...' : totalPending}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default WorkOrder;
