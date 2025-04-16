import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList,
  CartesianGrid,
} from 'recharts';
import { Card, Typography, Box } from '@mui/material';

const data = [
  { name: 'Apple', active: 2, expired: 18 },
  { name: 'Dell', active: 4, expired: 81 },
  { name: 'HSBC', active: 15, expired: 15 },
  { name: 'Lenovo', active: 1, expired: 36 },
  { name: 'LG Electronics', active: 0, expired: 26 },
  { name: 'Logitech', active: 1, expired: 44 },
];

const COLORS = {
  active: '#a8e6a1',  // softer green
  expired: '#ff9a9a', // soft coral red
};

const LineBar = () => {
  return (
    <Card
      variant="outlined"
      sx={{
        borderRadius: "8px",
        p: 2,
        boxShadow: 1,
        backgroundColor: '#fff',
        maxWidth: 600,
      }}
    >
      <Box display="flex" alignItems="center" textAlign="center" mb={1}>
        <Typography variant="subtitle2" sx={{ fontWeight: 500, flexGrow: 1, fontSize: 14 }}>
          Assets Warranty by Manufacturer
        </Typography>
      </Box>

      <ResponsiveContainer width="100%" height={290}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
          barCategoryGap={10}
        >
          <CartesianGrid stroke="#e0e0e0" horizontal={false} />
          <XAxis type="number" tick={{ fontSize: 12 }} />
          <YAxis type="category" dataKey="name" tick={{ fontSize: 13 }} width={100} />
          <Tooltip />
          <Bar dataKey="active" stackId="a" fill={COLORS.active} barSize={16}>
            <LabelList dataKey="active" position="insideLeft" fill="#333" fontSize={12} />
          </Bar>
          <Bar dataKey="expired" stackId="a" fill={COLORS.expired} barSize={16}>
            <LabelList dataKey="expired" position="insideRight" fill="#fff" fontSize={12} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default LineBar;
