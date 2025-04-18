import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Box, Card, Typography } from '@mui/material';

// Color sets per ring: [activeColor, inactiveColor]
const COLORS = [
  ['#9575cd', '#dfd9f1'], // Antivirus
  ['#42a5f5', '#d4e6fc'], // Updates
  ['#4db6ac', '#ccefeb'] // Firewall
];

const data = [
  { name: 'Rejected', value: 18 },
  { name: 'In Progress', value: 52 },
  { name: 'Completed', value: 73 }
];

const PieChartOne = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <Card
    className="dashboard-card"
      variant="outlined"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        // justifyContent: "start",
        borderRadius: '8px',
        p: 2,
        boxShadow: 3,
        // maxWidth: 600,
        position: 'relative'
      }}
    >
      <Box display="flex" alignItems="center" textAlign="center" mb={1}>
        <Typography variant="subtitle2" sx={{ fontWeight: 500, flexGrow: 1, fontSize: 14 }}>
        Assets by Status
        </Typography>
      </Box>

      <div className="dashboard-chart" onMouseLeave={() => setActiveIndex(null)} >

              <ResponsiveContainer  width={300} height={400}>


        <PieChart >
          {data.map((layer, index) => {
            const isActive = activeIndex === index;

            return (
              <Pie
                key={index}
                data={[{ value: layer.value }, { value: 100 - layer.value }]}
                cx="50%"
                cy="38%"
                innerRadius={50 + index * 28}
                outerRadius={78 + index * 28}
                startAngle={90}
                endAngle={-270}
                dataKey="value"
                onMouseEnter={() => setActiveIndex(index)}
                cursor="pointer"
                cornerRadius={4}
              >
                <Cell fill={COLORS[index][0]} opacity={isActive || activeIndex === null ? 1 : 0.2} />
                <Cell fill={COLORS[index][1]} opacity={isActive || activeIndex === null ? 1 : 0.1} />
              </Pie>
            );
          })}
        </PieChart>


      {/* </Box> */}

      {activeIndex !== null && (
        <Box
          sx={{
            position: 'absolute',
            top: '48%',
            left: '26%',
            display: 'flex',
            flexDirection: 'column',
            gap: 0,
            // transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            pointerEvents: 'none',
            p: 1
          }}
        >
          <Typography
            variant="subtitle2"
            sx={{
              fontSize: '0.8rem',
              fontWeight: 400
            }}
          >
            {data[activeIndex].name}
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontStyle: 'italic',
              fontWeight: 600,
              color: COLORS[activeIndex][0]
            }}
          >
            {data[activeIndex].value}%
          </Typography>
        </Box>
      )}
            </ResponsiveContainer>
            </div>
    </Card>
  );
};

export default PieChartOne;




      {/* <Box
        onMouseLeave={() => setActiveIndex(null)} // 👈 Reset on exit
        sx={{ position: 'relative' }}
      > */}