import React from 'react';
import { useNavigate } from 'react-router-dom';


// @icons
import { IconBuildings } from '@tabler/icons-react';
import UtilityCard from 'components/utils/card';

const PMScheduleTodayU = ({ pmOrders, loading }) => {
  const totalpmOrders = pmOrders.length;
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate('/preventive-maintenance');
  };

  return (
    <UtilityCard
      onClick={handleNavigate}
      icon={<IconBuildings size={32} stroke={1} />}
      title="Total PM Orders"
      count={totalpmOrders}
      description="Total PM tasks recorded"
      isLoading={loading}

    />
  );
};

export default PMScheduleTodayU;
