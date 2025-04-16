import React from 'react';

// @mui
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Avatar from 'components/mui/avatar';
import Typography from '@mui/material/Typography';

// @icons
import { IconBriefcase } from '@tabler/icons-react';

import UtilityCard from 'utils/UtilityCard';

const JobPlan = () => {
  return (


<UtilityCard
icon={<IconBriefcase size={32} color={"#999"} stroke={2} />}
title="Total Job Plans"
count="09"
description="Job Plans text Text"
iconColor="#3f51b5"
bgColor="#f5f5fb"
/>
  );
};

export default JobPlan;
