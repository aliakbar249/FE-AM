import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IconAffiliate } from '@tabler/icons-react';
import UtilityCard from 'components/utils/card';

const AssetInfo = ({ assets, loading }) => {
  const totalAssets = assets.length;
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate('/assets');
  };
  return (
    <UtilityCard
      onClick={handleNavigate}
      icon={<IconAffiliate size={32} stroke={1} />}
      title="Total Assets"
      count={totalAssets}
      description="Current asset inventory total"
      iconColor="text.primary"
      isLoading={loading}
    />
  );
};

export default AssetInfo;
