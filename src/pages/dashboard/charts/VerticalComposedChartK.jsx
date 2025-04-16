import React from 'react';
import {
  ComposedChart,
  Line,
  Area,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Card, Typography, Box } from '@mui/material';

const data = [
  { name: 'Page A', uv: 590, pv: 800, amt: 1400 },
  { name: 'Page B', uv: 868, pv: 967, amt: 1506 },
  { name: 'Page C', uv: 1397, pv: 1098, amt: 989 },
  { name: 'Page D', uv: 1480, pv: 1200, amt: 1228 },
  { name: 'Page E', uv: 1520, pv: 1108, amt: 1100 },
  { name: 'Page F', uv: 1400, pv: 680, amt: 1700 },
];

const VerticalComposedChartK = () => {
  return (
    <Card
      variant="outlined"
      sx={{
        borderRadius: "8px",
        py: 2,
        boxShadow: 1,
        backgroundColor: '#fff',
        maxWidth: 600,
      }}
    >
      <Box display="flex" alignItems="center" textAlign="center" mb={1}>
        <Typography variant="subtitle2" sx={{ fontWeight: 500, flexGrow: 1, fontSize: 14 }}>
          Vertical Composed Data Overview
        </Typography>
      </Box>

      <ResponsiveContainer width="100%" height={290}>
        <ComposedChart
          layout="vertical"
          data={data}
          margin={{ top: 20, right: 20, bottom: 20, left: 0 }}
        >
          <CartesianGrid stroke="#e0e0e0" />
          <XAxis type="number" tick={{ fontSize: 12 }} />
          <YAxis dataKey="name" type="category" tick={{ fontSize: 13 }} width={100} />
          <Tooltip />
          <Legend />
          <Area dataKey="amt" fill="#8884d8" stroke="#8884d8" />
          <Bar dataKey="pv" barSize={16} fill="#413ea0" />
          <Line dataKey="uv" stroke="#ff7300" />
        </ComposedChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default VerticalComposedChartK;
