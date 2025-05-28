import React, { useRef, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Box, Card, CircularProgress, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { selectWorkOrders, selectIsLoading } from '../../../features/workOrders/workOrdersSlice';
import useResizeObserver from 'hooks/useResizeObserver';

const COLORS = [
  ['#9575cd', '#dfd9f1'],
  ['#42a5f5', '#d4e6fc'],
  ['#4db6ac', '#ccefeb']
];

const PieChartOne = () => {
  const containerRef = useRef(null);
  const { width } = useResizeObserver(containerRef);

  const [activeIndex, setActiveIndex] = useState(null);
  const workOrdersData = useSelector(selectWorkOrders);
  const isLoading = useSelector(selectIsLoading);

  const totalWorkOrders = workOrdersData.length;
  const totalPending = workOrdersData.filter((order) => order.status === 'pending').length;
  const totalInProgress = workOrdersData.filter((order) => order.status === 'inProgress').length;
  // const totalOnHold = workOrdersData.filter((order) => order.status === 'onHold').length; // not using for now
  const totalCompleted = workOrdersData.filter((order) => order.status === 'completed').length;

  const data = [
    { name: 'Pending', value: totalPending },
    { name: 'In Progress', value: totalInProgress },
    { name: 'Completed', value: totalCompleted }
  ];

  const chartSize = Math.min(width, 300);
  const baseInnerRadius = chartSize * 0.12;
  const baseOuterRadius = chartSize * 0.19;

  return (
    <Card
      ref={containerRef}
      variant="outlined"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        borderRadius: '8px',
        p: 2,
        boxShadow: 3,
        position: 'relative',
        height: {
          xs: 240, // ~≤1024px
          sm: 240, // ~1024px - 1280px
          md: 280, // ~1280px - 1440px
          lg: 320, // ~1440px - 1535px
          xl: 353.8 // ≥1536px
        }
      }}
    >
      <Box display="flex" alignItems="center" textAlign="center" mb={1}>
        <Typography variant="subtitle2" sx={{ fontWeight: 500, flexGrow: 1, fontSize: 14 }}>
          Work Orders by Status
        </Typography>
      </Box>

      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px' }}>
          <CircularProgress sx={{ color: '#1968B2' }} />
        </Box>
      ) : chartSize > 0 ? (
        <Box
          sx={{
            position: 'relative',
            width: chartSize,
            height: chartSize,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            // Custom media query for screen sizes 740px–899px
            '@media screen and (min-width: 740px) and (max-width: 800px)': {
              paddingBottom: '60px'
            },
            '@media screen and (min-width: 800px) and (max-width: 899px)': {
              paddingBottom: '80px'
            },
            '@media screen and (min-width: 1060px) and (max-width: 1200px)': {
              paddingBottom: '60px'
            }
          }}
          onMouseLeave={() => setActiveIndex(null)}
        >
          <PieChart width={chartSize} height={chartSize}>
            {data.map((layer, index) => {
              const innerRadius = baseInnerRadius + index * 20;
              const outerRadius = baseOuterRadius + index * 20;
              const isActive = activeIndex === index;

              return (
                <Pie
                  key={index}
                  data={[{ value: layer.value }, { value: totalWorkOrders - layer.value }]}
                  cx="50%"
                  cy="50%"
                  innerRadius={innerRadius}
                  outerRadius={outerRadius}
                  startAngle={90}
                  endAngle={-270}
                  dataKey="value"
                  onMouseEnter={() => setActiveIndex(index)}
                  cornerRadius={4}
                  cursor="pointer"
                >
                  <Cell fill={COLORS[index][0]} opacity={isActive || activeIndex === null ? 1 : 0.2} />
                  <Cell fill={COLORS[index][1]} opacity={isActive || activeIndex === null ? 1 : 0.1} />
                </Pie>
              );
            })}
          </PieChart>

          {activeIndex !== null && (
            <Box
              sx={{
                position: 'absolute',
                display: 'flex',
                flexDirection: 'column',
                gap: 0,
                textAlign: 'center',
                pointerEvents: 'none',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                // Custom media query for screen sizes 740px–899px
                '@media screen and (min-width: 740px) and (max-width: 800px)': {
                  paddingBottom: '60px'
                },
                '@media screen and (min-width: 800px) and (max-width: 899px)': {
                  paddingBottom: '80px'
                },
                '@media screen and (min-width: 1060px) and (max-width: 1200px)': {
                  paddingBottom: '60px'
                }
              }}
            >
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 400,
                  fontStyle: 'italic',
                  fontSize: {
                    xs: '0.3rem', // small mobile
                    sm: '0.5rem', // small tablets
                    md: '0.7rem', // default tablets/laptops
                    lg: '0.78rem',
                    xl: '0.73rem'
                  }
                }}
              >
                {data[activeIndex].name}
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 600,
                  color: COLORS[activeIndex][0],
                  fontSize: {
                    xs: '0.6rem', // Extra small: 0px – 599px (mobile)
                    sm: '0.8rem', // Small:       600px – 899px (large phones / tablets)
                    md: '0.9rem', // Medium:      900px – 1199px (tablets / small laptops)
                    lg: '1.3rem', // Large:       1200px – 1535px (desktops)
                    xl: '1.3rem' // Extra large: 1536px and up (large desktops)
                  }
                }}
              >
                {data[activeIndex].value}
              </Typography>
            </Box>
          )}
        </Box>
      ) : null}
    </Card>
  );
};

export default PieChartOne;
