import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList
} from 'recharts';
import { Card, Typography, Box, useTheme } from '@mui/material'; 

const data = [
  { name: 'Overheating', cost: 1550 },
  { name: 'Seal Leak', cost: 920 },
  { name: 'Corrosion', cost: 720 },
  { name: 'Blockage', cost: 480 },
  { name: 'Electrical Fault', cost: 1350 },
];

const CostPerFailureTypeChart = () => {
  const theme = useTheme();
  const primaryColor = theme.palette.primary.main; 

  return (
    <Card
      className="dashboard-card"
      variant="outlined"
      sx={{
        boxShadow: 3,
        borderRadius: '8px',
        p: 2
      }}
    >
      <Box display="flex" alignItems="center" textAlign="center" mb={1}>
        <Typography variant="subtitle2" sx={{ fontWeight: 500, flexGrow: 1, fontSize: 14 }}>
          Cost per Failure Type
        </Typography>
      </Box>
      <div className="dashboard-chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              type="number"
              allowDecimals={false}
              tick={{ fontSize: 12 }}
              tickFormatter={(v) => `${v}k`}
            />
            <YAxis
              dataKey="name"
              type="category"
              width={80}
              tick={{ fontSize: 13 }}
            />
            <Tooltip formatter={(value) => `${value}k`} />
            <Bar
              dataKey="cost"
              fill={primaryColor} 
              name="Cost"
              barSize={20}
            >
              <LabelList
                dataKey="cost"
                position="right"
                formatter={(val) => `${val}k`}
                fill="#fff"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default CostPerFailureTypeChart;
