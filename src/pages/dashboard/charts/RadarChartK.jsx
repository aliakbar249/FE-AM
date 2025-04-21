import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  Legend,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';
import { Card, Typography, Box } from '@mui/material';

const data = [
  { subject: 'Toronto', A: 120, B: 110, fullMark: 150 },
  { subject: 'Hong Kong', A: 98, B: 130, fullMark: 150 },
  { subject: 'London', A: 86, B: 130, fullMark: 150 },
  { subject: 'Singapore', A: 99, B: 100, fullMark: 150 },
  { subject: 'Dubai', A: 85, B: 90, fullMark: 150 },
  { subject: 'Lahore', A: 65, B: 85, fullMark: 150 },
];

const RadarChartK = () => {
  return (
    <Card
    className="dashboard-card"
      variant="outlined"
      sx={{
        borderRadius: "8px",
        p: 2,
        boxShadow: 3,
        // maxWidth: 600,
      }}
    >
      <Box display="flex" alignItems="center" textAlign="center" mb={1}>
        <Typography variant="subtitle2" sx={{ fontWeight: 500, flexGrow: 1, fontSize: 14 }}>
          Supplier Scores
        </Typography>
      </Box>
      <div className="dashboard-chart" >

      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#e0e0e0" />
          <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
          <PolarRadiusAxis angle={30} domain={[0, 150]} tick={{ fontSize: 12 }} />
          <Radar name="A4 Tech" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
          <Radar name="Techologix" dataKey="B" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
          {/* <Legend /> */}
        </RadarChart>
      </ResponsiveContainer>
      </div>

    </Card>
  );
};

export default RadarChartK;
