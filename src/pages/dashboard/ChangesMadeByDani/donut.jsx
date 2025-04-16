import React from 'react';
import { Gauge } from '@mui/x-charts/Gauge';
import { Box, Typography } from '@mui/material';

const DonutChart = () => {
  // Define spacing and size for each layer
  const layers = [
    { value: 85, size: 300, color: '#6ba6ff' },  // Outer - Blue
    { value: 70, size: 240, color: '#a58bff' },  // Purple
    { value: 55, size: 180, color: '#7be0c5' },  // Teal
    { value: 40, size: 120, color: '#c9eff1' },  // Light Mint
  ];
  
  return (
    <Box
      sx={{
        position: 'relative',
        width: 300,
        height: 300,
        margin: 'auto',
        borderRadius: 2,
        paddingInline: 1,
        marginBlock: 'auto',
      }}
    >
      {/* Render each gauge layer */}
      {layers.map((layer, index) => {
        const offset = (300 - layer.size) / 2;
        return (
          <Gauge
            key={index}
            value={layer.value}
            thickness={10}
            sx={{
              position: 'absolute',
              top: offset,
              left: offset,
              '& .MuiGauge-valueArc': {
                fill: layer.color,
              },
              '& .MuiGauge-referenceArc': {
                fill: '#f0f0f0', // Light background ring
              },
            }}
            width={layer.size}
            height={layer.size}
          />
        );
      })}

      {/* Center label */}
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          textAlign: 'center',
        }}
      >
        <Typography variant="subtitle2" color="text.secondary">
          Firewall
        </Typography>
        <Typography variant="h6" fontWeight="bold">
          66%
        </Typography>
      </Box>
    </Box>
  );
};

export default DonutChart;
