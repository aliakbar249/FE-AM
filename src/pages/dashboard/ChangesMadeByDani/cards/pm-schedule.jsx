import React from 'react';

// @mui
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Avatar from 'components/mui/avatar';
import Typography from '@mui/material/Typography';

// @icons
import { IconCalendarDue } from '@tabler/icons-react';
import UtilityCard from 'utils/UtilityCard';

const PMScheduleTodayU = () => {
  return (
    <UtilityCard
      icon={<IconCalendarDue size={32} color={'#999'} stroke={2} />}
      title="PM Schedule Today"
      count="237"
      description="PM schedule today text"
      iconColor="white"
      bgColor="red"
    />
  );
};

export default PMScheduleTodayU;
