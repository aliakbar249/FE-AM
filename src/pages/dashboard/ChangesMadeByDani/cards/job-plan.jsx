import React from 'react';
import { useNavigate } from 'react-router-dom';


// @icons
import { IconBriefcase } from '@tabler/icons-react';

import UtilityCard from 'utils/UtilityCard';


const JobPlan = ({suppliers, loading}) => {
const totalSuppliers = suppliers.length;

const navigate = useNavigate();

const handleNavigate = () => {
  navigate('/supplier');
};
  return (


<UtilityCard
onClick={handleNavigate}
icon={<IconBriefcase size={32} color={"#999"} stroke={2} />}
title="Total Suppliers"
count={loading ? '...' : totalSuppliers}
description="Total Suppliers Text"
iconColor="#3f51b5"
bgColor="#f5f5fb"
/>
  );
};

export default JobPlan;
