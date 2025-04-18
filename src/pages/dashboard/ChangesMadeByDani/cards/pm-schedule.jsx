import React from 'react';
import { useNavigate } from 'react-router-dom';

// @mui
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Avatar from 'components/mui/avatar';
import Typography from '@mui/material/Typography';

// @icons
import { IconCalendarDue } from '@tabler/icons-react';
import UtilityCard from 'utils/UtilityCard';

const PMScheduleTodayU = ({pmOrders, loading}) => {

  const totalpmOrders = pmOrders.length;
  const navigate = useNavigate();

const handleNavigate = () => {
  navigate('/preventive-maintenance');
};

  return (
    <UtilityCard
    onClick={handleNavigate}
      icon={<IconCalendarDue size={32} color={'#999'} stroke={2} />}
      title="Total PM Orders"
      count={loading ? '...' : totalpmOrders}
      description="PM schedule today text"
      iconColor="white"
      bgColor="red"
    />
  );
};

export default PMScheduleTodayU;



