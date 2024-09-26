import React from 'react';

// @mui
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { Typography } from '@mui/material';
const DowntimeLA = () => {
  return (
    <Card>
      <CardContent>
        <Typography color="textPrimary" my={2} fontWeight={700}>
          Overall Progress
        </Typography>
        <GaugeChart total={95} completed={26} delayed={35} ongoing={35} />
      </CardContent>
    </Card>
  );
};

export default DowntimeLA;

const GaugeChart = ({ total, completed, delayed, ongoing }) => {
  const totalProjects = total;
  const completedProjects = completed;
  const delayedProjects = delayed;
  const ongoingProjects = ongoing;

  // Calculate percentage values
  const completedPercentage = (completedProjects / totalProjects) * 100;
  const delayedPercentage = (delayedProjects / totalProjects) * 100;
  const ongoingPercentage = (ongoingProjects / totalProjects) * 100;

  // Function to calculate arc length based on percentage
  const calculateArc = (percentage, radius = 40) => {
    const angle = (percentage / 100) * 180; // Convert percentage to angle (0-180)
    const radians = (angle * Math.PI) / 180; // Convert angle to radians

    const x = 50 + radius * Math.cos(radians);
    const y = 50 - radius * Math.sin(radians);

    return `M 10 50 A ${radius} ${radius} 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)}`;
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <svg width="250" height="140" viewBox="0 0 100 57" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="green" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00e396" />
            <stop offset="100%" stopColor="#00e396" />
          </linearGradient>
          <linearGradient id="orange" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffb300" />
            <stop offset="100%" stopColor="#ffb300" />
          </linearGradient>
          <linearGradient id="red" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ff4560" />
            <stop offset="100%" stopColor="#ff4560" />
          </linearGradient>
        </defs>

        {/* Background track */}
        <path d="M10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#e7e7e7" strokeWidth="10" />

        {/* Completed section */}
        <path d={calculateArc(completedPercentage)} fill="none" stroke="url(#green)" strokeWidth="10" strokeLinecap="round" />

        {/* Delayed section */}
        <path
          d={calculateArc(delayedPercentage + completedPercentage)}
          fill="none"
          stroke="url(#orange)"
          strokeWidth="10"
          strokeLinecap="round"
        />

        {/* Ongoing section */}
        <path
          d={calculateArc(ongoingPercentage + delayedPercentage + completedPercentage)}
          fill="none"
          stroke="url(#red)"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </svg>

      <div style={{ marginTop: '-10px', fontSize: '22px', fontWeight: 'bold' }}>
        {((completedProjects / totalProjects) * 100).toFixed(0)}%
      </div>
      <div>Completed</div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '10px' }}>
        <div>
          <strong>{totalProjects}</strong>
          <div>Total projects</div>
        </div>
        <div>
          <strong>{completedProjects}</strong>
          <div>Completed</div>
        </div>
        <div>
          <strong>{delayedProjects}</strong>
          <div>Delayed</div>
        </div>
        <div>
          <strong>{ongoingProjects}</strong>
          <div>Ongoing</div>
        </div>
      </div>
    </div>
  );
};
