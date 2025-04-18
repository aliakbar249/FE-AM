import React from 'react';
import { useNavigate } from 'react-router-dom';

// @mui
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Avatar from 'components/mui/avatar';
import Typography from '@mui/material/Typography';

// @icons
import { IconCube  } from '@tabler/icons-react';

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
icon={<IconCube  size={32} color={"#999"} stroke={2} />}
title="Total Assets"
count={loading ? '...' : totalAssets}
description="Assets Text"
iconColor="#3f51b5"
bgColor="#f5f5fb"
/>
  );
};

export default AssetInfo;


