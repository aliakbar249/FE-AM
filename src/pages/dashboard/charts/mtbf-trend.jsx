import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList } from 'recharts';
import { Card, Typography, Box, useTheme } from '@mui/material';

// Sample MTBF data
const mtbfData = [
  { month: 'Jan', mtbf: 450 },
  { month: 'Feb', mtbf: 510 },
  { month: 'Mar', mtbf: 390 },
  { month: 'Apr', mtbf: 610 },
  { month: 'May', mtbf: 580 },
  { month: 'Jun', mtbf: 475 },
];

const MtbfTrendChart = () => {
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
          MTBF Trend (Hours)
        </Typography>
      </Box>
      <div className="dashboard-chart">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={mtbfData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12 }} axisLine={false} tickLine={false} domain={['dataMin - 50', 'dataMax + 50']} />

            <Tooltip formatter={(value) => `${value} hrs`} labelStyle={{ fontSize: 13 }} />
            <Line type="monotone" dataKey="mtbf" stroke={primaryColor} strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} name="MTBF">
              <LabelList dataKey="mtbf" position="top" fill="#333" fontSize={12} formatter={(val) => `${val}`} />
            </Line>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default MtbfTrendChart;
