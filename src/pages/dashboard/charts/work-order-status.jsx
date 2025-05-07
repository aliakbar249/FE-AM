import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Box, Card, CircularProgress, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { selectWorkOrders, selectIsLoading } from '../../../features/workOrders/workOrdersSlice';

const COLORS = [
  ['#9575cd', '#dfd9f1'],
  ['#42a5f5', '#d4e6fc'],
  ['#4db6ac', '#ccefeb']
];

const PieChartOne = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const workOrdersData = useSelector(selectWorkOrders);
  const isLoading = useSelector(selectIsLoading);

  const totalPending = workOrdersData.filter((order) => order.status === 'pending').length;
  const totalInProgress = workOrdersData.filter((order) => order.status === 'inProgress').length;
  // const totalOnHold = workOrdersData.filter((order) => order.status === 'onHold').length; // not using for now
  const totalCompleted = workOrdersData.filter((order) => order.status === 'completed').length;

  const data = [
    { name: 'Pending', value: totalPending },
    { name: 'In Progress', value: totalInProgress },
    { name: 'Completed', value: totalCompleted }
  ];

  return (
    <Card
      className="dashboard-card"
      variant="outlined"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        borderRadius: '8px',
        p: 2,
        boxShadow: 3,
        position: 'relative'
      }}
    >
      <Box display="flex" alignItems="center" textAlign="center" mb={1}>
        <Typography variant="subtitle2" sx={{ fontWeight: 500, flexGrow: 1, fontSize: 14 }}>
          Work Orders by Status
        </Typography>
      </Box>

      <div className="dashboard-chart" onMouseLeave={() => setActiveIndex(null)}>
        <ResponsiveContainer width={300} height={400}>
          <PieChart>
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
        </ResponsiveContainer>

        {/* </Box> */}

        {activeIndex !== null && (
          <Box
            sx={{
              position: 'absolute',
              top: '48%',
              left: '45%',
              display: 'flex',
              flexDirection: 'column',
              gap: 0,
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
              {data[activeIndex].value}
            </Typography>
          </Box>
        )}
      </div>
    </Card>
  );
};

export default PieChartOne;
