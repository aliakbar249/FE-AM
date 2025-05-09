import React, { useMemo } from 'react';
import { BarChart } from '@mui/x-charts/BarChart';
import { Box, Card, CircularProgress, Stack, Typography } from '@mui/material';
import { ResponsiveContainer } from 'recharts';
import { useSelector } from 'react-redux';
import { selectWorkOrders } from '../../../features/workOrders/workOrdersSlice';

const ChartOne = ({ selectedDate, viewMode, loading }) => {
  const workOrders = useSelector(selectWorkOrders);

  const balanceSheet = useMemo(() => {
    const result = {};
    const allDates = new Set();

    workOrders.forEach(({ createdAt, workorder_type }) => {
      const date = new Date(createdAt);
      const month = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const day = `${month}-${String(date.getDate()).padStart(2, '0')}`;

      if (selectedDate && viewMode === 'month' && month !== selectedDate) return;
      if (selectedDate && viewMode === 'date' && day !== selectedDate) return;

      const key = viewMode === 'month' ? day : month;
      allDates.add(key);

      if (!result[key]) {
        result[key] = { date: key, corrective: 0, preventive: 0 };
      }

      if (workorder_type === 'corrective') {
        result[key].corrective += 1;
      } else if (workorder_type === 'preventive') {
        result[key].preventive += 1;
      }
    });

    const sortedDates = Array.from(allDates).sort((a, b) => new Date(a) - new Date(b));
    const finalData = sortedDates.map((date) => result[date] || { date, corrective: 0, preventive: 0 });

    return finalData.length === 0 ? [{ date: 'No Data', corrective: 0, preventive: 0 }] : finalData;
  }, [workOrders, selectedDate, viewMode]);

  return (
    <Card
      className="dashboard-card"
      variant="outlined"
      sx={{
        borderRadius: '8px',
        p: 2,
        boxShadow: 3
      }}
    >
      <Box display="flex" alignItems="center" textAlign="center" mb={1}>
        <Typography variant="subtitle2" sx={{ fontWeight: 500, flexGrow: 1, fontSize: 14 }}>
          Unplanned vs Planned
        </Typography>
      </Box>

      <div className="dashboard-chart dashboard-mui-chart">
        <ResponsiveContainer width="100%" height="100%">
          {loading ? (
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%',
                height: '100%'
              }}
            >
              <CircularProgress size={34} color="primary" />
            </Box>
          ) : (
            <BarChart
              dataset={balanceSheet}
              series={[
                {
                  dataKey: 'corrective',
                  stack: 'workorders',
                  color: '#4db6ac',
                  label: 'Planned'
                },
                {
                  dataKey: 'preventive',
                  stack: 'workorders',
                  color: '#9575cd',
                  label: 'Unplanned'
                }
              ]}
              xAxis={[{ scaleType: 'band', dataKey: 'date', tickLabelStyle: { fontSize: 12, fill: '#999' } }]}
              yAxis={[
                {
                  tickLabelStyle: { fontSize: 12, fill: '#999' }
                }
              ]}
              grid={{ vertical: false, horizontal: true }}
              slotProps={{
                legend: {
                  hidden: true
                }
              }}
            />
          )}
        </ResponsiveContainer>

        <Box sx={{ mt: 0.5 }}>
          <Stack direction="row" spacing={3} justifyContent="center">
            {customLegendItems.map((item, idx) => (
              <Stack key={idx} direction="row" alignItems="center" spacing={1}>
                <Box
                  sx={{
                    width: 24,
                    height: 12,
                    borderRadius: '2px',
                    backgroundColor: item.color,
                    border: '1px solid #ccc'
                  }}
                />
                <Typography sx={{ fontSize: 14 }} color="text.secondary">
                  {item.label}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Box>
      </div>
    </Card>
  );
};

const customLegendItems = [
  { label: 'Planned', color: '#4db6ac' },
  { label: 'Unplanned', color: '#9575cd' }
];

export default ChartOne;
