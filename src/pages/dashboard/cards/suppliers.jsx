import React from 'react';
import { useNavigate } from 'react-router-dom';

// @icons
import { IconTir } from '@tabler/icons-react';

import UtilityCard from 'components/utils/card';

const Suppliers_Card = ({ suppliers, loading }) => {
  const totalSuppliers = suppliers.length;

  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate('/supplier');
  };
  return (
    <UtilityCard
      onClick={handleNavigate}
      icon={<IconTir size={32} stroke={1} />}
      title="Total Suppliers"
      count={totalSuppliers}
      description="Suppliers currently registered"
      isLoading={loading}
    />
  );
};

export default Suppliers_Card;
