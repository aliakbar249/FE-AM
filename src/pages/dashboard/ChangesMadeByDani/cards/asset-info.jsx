import React from 'react';
import { useNavigate } from 'react-router-dom';



// @icons

import { IconAffiliate  } from "@tabler/icons-react";


import UtilityCard from 'utils/UtilityCard';

const AssetInfo = ({assets, loading}) => {
  const totalAssets = assets.length;
  const navigate = useNavigate();

const handleNavigate = () => {
  navigate('/asset');
};
  return (


<UtilityCard
onClick={handleNavigate}
icon={<IconAffiliate   size={32} stroke={1} />}
title="Total Assets"
count={loading ? '...' : totalAssets}
description="Current asset inventory total"
iconColor="text.primary"
/>
  );
};

export default AssetInfo;


