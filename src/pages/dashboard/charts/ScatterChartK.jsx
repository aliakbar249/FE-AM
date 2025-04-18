import React from 'react';
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Card, Typography, Box } from '@mui/material';

const data01 = [
  { x: 10, y: 30 },
  { x: 30, y: 200 },
  { x: 45, y: 100 },
  { x: 50, y: 400 },
  { x: 70, y: 150 },
  { x: 100, y: 250 },
];

const data02 = [
  { x: 30, y: 20 },
  { x: 50, y: 180 },
  { x: 75, y: 240 },
  { x: 100, y: 100 },
  { x: 120, y: 190 },
];

const ScatterChartK = () => {
  return (
    <Card
    className="dashboard-card"
      variant="outlined"
      sx={{
        borderRadius: "8px",
        p: 2,
        boxShadow: 3,
        maxWidth: 600,
      }}
    >
      <Box display="flex" alignItems="center" textAlign="center" mb={1}>
        <Typography variant="subtitle2" sx={{ fontWeight: 500, flexGrow: 1, fontSize: 14 }}>
          Cost Profit Comparison
        </Typography>
      </Box>

      <div className="dashboard-chart" >


      <ResponsiveContainer width="100%" height="100%">
        
        <ScatterChart
          margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
        >
          <CartesianGrid stroke="#e0e0e0" />
          <XAxis type="number" dataKey="x" name="Date" tick={{ fontSize: 12 }} />
          <YAxis type="number" dataKey="y" name="Profit" unit="k" tick={{ fontSize: 12 }} />
          <ZAxis type="number" range={[100]} />
          <Tooltip cursor={{ strokeDasharray: '3 3' }} />
          <Legend />
          <Scatter name="Cost" data={data01} fill="#8884d8" line shape="cross" />
          <Scatter name="Profit" data={data02} fill="#82ca9d" line shape="diamond" />
        </ScatterChart>
      </ResponsiveContainer>
      </div>

    </Card>
  );
};

export default ScatterChartK;
