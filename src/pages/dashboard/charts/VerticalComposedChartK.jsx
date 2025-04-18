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

// Updated color palette to match LineBar card
const COLORS = {
  bar: '#a8e6a1',       // soft green
  area: '#2e4053',      // light pinkish red
  line: '#82b6ff'       // soft sky blue
};

const VerticalComposedChartK = () => {
  return (
    <Card
    className="dashboard-card"
      variant="outlined"
      sx={{
        borderRadius: '8px',      // consistent rounded corners
        p: 2,                     // same padding as LineBar
        boxShadow: 3,
        maxWidth: 600
      }}
    >
      <Box display="flex" alignItems="center" textAlign="center" mb={1}>
        <Typography
          variant="subtitle2"
          sx={{ fontWeight: 500, flexGrow: 1, fontSize: 14 }}
        >
          Vertical Composed Data Overview
        </Typography>
      </Box>
      <div className="dashboard-chart" >

      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          layout="vertical"
          data={data}
          margin={{ top: 5, right: 20, bottom: 5, left: 0 }}
        >
          {/* Light gridlines like in LineBar */}
          <CartesianGrid stroke="#e0e0e0" horizontal={false} />

          {/* Axis styles aligned with other card */}
          <XAxis type="number" tick={{ fontSize: 12 }} />
          <YAxis dataKey="name" type="category" tick={{ fontSize: 13 }} width={100} />

          <Tooltip />
          <Legend iconType="circle" />

          {/* Updated colors for smooth and soft palette */}
          <Area dataKey="amt" fill={COLORS.area} stroke={COLORS.area} />
          <Bar dataKey="pv" barSize={16} fill={COLORS.bar} />
          <Line dataKey="uv" stroke={COLORS.line} strokeWidth={2} dot={{ r: 3 }} />
        </ComposedChart>
      </ResponsiveContainer>
      </div>

    </Card>
  );
};

export default VerticalComposedChartK;
