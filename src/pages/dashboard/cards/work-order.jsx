import React from 'react';
import { useNavigate } from 'react-router-dom';




// @icons
import { IconBriefcase2 } from '@tabler/icons-react';
import UtilityCard from 'components/utils/card';


const OverviewWorkOrders = ({workOrders, loading}) => {

  const totalCreated = workOrders.length;

  const navigate = useNavigate();

const handleNavigate = () => {
  navigate('/reportingcharts');
};


  return (
    <UtilityCard
    onClick={handleNavigate}
          icon={<IconBriefcase2 size={32} stroke={1} />}
          title="Total Work Orders"
          count={totalCreated}
          description="All generated work orders"
          isLoading={loading}

        />
  );
};


export default OverviewWorkOrders;






