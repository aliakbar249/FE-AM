import React from 'react';
import { useNavigate } from 'react-router-dom';

// @mui
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Avatar from 'components/mui/avatar';
import Typography from '@mui/material/Typography';

// @icons
import { IconLiveView } from '@tabler/icons-react';
import UtilityCard from 'utils/utilityCard';

const OverviewWorkOrders = ({workOrders, loading}) => {

  const totalCreated = workOrders.length;

  const navigate = useNavigate();

const handleNavigate = () => {
  navigate('/reportingcharts');
};
  // const totalCompleted = workOrders.filter((order) => order.status === 'completed').length;
  // const totalPending = workOrders.filter((order) => order.status === 'pending').length;

  return (
    <UtilityCard
    onClick={handleNavigate}
          icon={<IconLiveView size={32} color={"#999"} stroke={2} />}
          title="Total Work Orders"
          count={loading ? '...' : totalCreated}
          description="Work Orders Text"
          iconColor="#3f51b5"
          bgColor="#f5f5fb"
        />
  );
};

{/* <Box display="flex" gap={14}>
<Typography variant="h4" component="p">
  {loading ? '...' : totalCreated}
</Typography>
<Typography variant="h4" component="p">
  {loading ? '...' : totalCompleted}
</Typography>
<Typography variant="h4" component="p">
  {loading ? '...' : totalPending}
</Typography>
</Box> */}

export default OverviewWorkOrders;






