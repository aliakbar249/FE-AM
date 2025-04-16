import React from 'react';

// @mui
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Avatar from 'components/mui/avatar';
import Typography from '@mui/material/Typography';

// @icons
import { IconLiveView } from '@tabler/icons-react';
import UtilityCard from 'utils/utilityCard';

const OverviewWorkOrders = () => {
  return (
    <UtilityCard
          icon={<IconLiveView size={32} color={"#999"} stroke={2} />}
          title="Overview Work Orders"
          count="182"
          description="WOrk ORDERS OVERVIEW TEXT"
          iconColor="#3f51b5"
          bgColor="#f5f5fb"
        />
  );
};

export default OverviewWorkOrders;