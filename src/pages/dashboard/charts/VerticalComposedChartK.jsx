import React from 'react';

// import {useAssets} from "../../asset/context"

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
  { name: 'Building', uv: 590, pv: 800, amt: 1400 },
  { name: 'Floor', uv: 868, pv: 967, amt: 1506 },
  { name: 'Abandoned', uv: 1397, pv: 1098, amt: 989 },
  { name: 'Room', uv: 1480, pv: 1200, amt: 1228 },
  { name: 'MRO', uv: 1520, pv: 1108, amt: 1100 },
];

// Updated color palette to match LineBar card
const COLORS = {
  bar: '#a8e6a1',       // soft green
  area: '#2e4053',      // light pinkish red
  line: '#82b6ff'       // soft sky blue
};

const VerticalComposedChartK = () => {

  // const { rawData } = useAssets();

  // const totalPending = workOrdersData.filter((order) => order.status === 'pending').length;
  // const totalInProgress = workOrdersData.filter((order) => order.status === 'inProgress').length;
  // const totalOnHold = workOrdersData.filter((order) => order.status === 'onHold').length; // not using for now
  // const totalCompleted = workOrdersData.filter((order) => order.status === 'completed').length;
  
  return (
    <Card
    className="dashboard-card"
      variant="outlined"
      sx={{
        borderRadius: '8px',      // consistent rounded corners
        p: 2,                     // same padding as LineBar
        boxShadow: 3,
        // maxWidth: 600
      }}
    >
      <Box display="flex" alignItems="center" textAlign="center" mb={1}>
        <Typography
          variant="subtitle2"
          sx={{ fontWeight: 500, flexGrow: 1, fontSize: 14 }}
        >
          Location by Type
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

          {/* <Tooltip /> */}
          {/* <Legend iconType="circle" /> */}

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
