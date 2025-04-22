import React, { useMemo } from 'react';
import { LineChart } from '@mui/x-charts/LineChart';
import { Box, Card, CircularProgress, Stack, Typography } from '@mui/material';
import { ResponsiveContainer } from 'recharts';

const ChartOne = ({ workOrders, loading, viewMode, selectedDate }) => {
  const getMonthLabel = (date) => new Date(date).toLocaleString('default', { month: 'short' });

  const aggregatedData = useMemo(() => {
    const workOrderCounts = {};
    let hasData = false;

    workOrders.forEach((order) => {
      const date = new Date(order.createdAt);
      const formattedDate = date.toISOString().split('T')[0];
      const monthLabel = getMonthLabel(date);

      if (selectedDate) {
        if (viewMode === 'date' && formattedDate !== selectedDate) return;
        if (viewMode === 'month' && !formattedDate.startsWith(selectedDate)) return;
      }

      const key = selectedDate ? formattedDate : monthLabel;
      if (!workOrderCounts[key]) {
        workOrderCounts[key] = { Created: 0, Completed: 0, Pending: 0 };
      }
      workOrderCounts[key].Created += 1;
      order.status === 'completed' ? workOrderCounts[key].Completed++ : workOrderCounts[key].Pending++;
      hasData = true;
    });

    if (selectedDate && !workOrderCounts[selectedDate]) {
      workOrderCounts[selectedDate] = { Created: 0, Completed: 0, Pending: 0 };
    }
    const dataKeys = Object.keys(workOrderCounts);
    if (dataKeys.length === 1) {
      const onlyKey = dataKeys[0];
      const onlyDate = new Date(onlyKey);

      const prevDate = new Date(onlyDate);
      prevDate.setDate(prevDate.getDate() - 1);
      const prevDateStr = prevDate.toISOString().split('T')[0];

      const nextDate = new Date(onlyDate);
      nextDate.setDate(nextDate.getDate() + 1);
      const nextDateStr = nextDate.toISOString().split('T')[0];

      if (!workOrderCounts[prevDateStr]) {
        workOrderCounts[prevDateStr] = { Created: 0, Completed: 0, Pending: 0 };
      }
      if (!workOrderCounts[nextDateStr]) {
        workOrderCounts[nextDateStr] = { Created: 0, Completed: 0, Pending: 0 };
      }
    }

    return {
      data: Object.keys(workOrderCounts).map((key) => ({
        label: key,
        Created: workOrderCounts[key]?.Created || 0,
        Completed: workOrderCounts[key]?.Completed || 0,
        Pending: workOrderCounts[key]?.Pending || 0
      })),
      hasData
    };
  }, [selectedDate, viewMode, workOrders]);

  return (
    <Card
      className="dashboard-card work-order-card"
      variant="outlined"
      sx={{
        borderRadius: '8px',
        p: 2,
        boxShadow: 3
      }}
    >
      <Box display="flex" alignItems="center" textAlign="center" mb={2} sx={{ width: '100%' }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 500, fontSize: 14, flexGrow: 1 }}>
          Work Orders Overview
        </Typography>
      </Box>

      <div className="dashboard-chart dashboard-mui-chart ">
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
            <LineChart
              series={[
                { data: aggregatedData.data.map((d) => d.Created), label: 'Created', color: '#7aa9f7', area: true },
                { data: aggregatedData.data.map((d) => d.Completed), label: 'Completed', color: '#7bdcb5', area: true },
                { data: aggregatedData.data.map((d) => d.Pending), label: 'Pending', color: '#ACA2E3', area: true }
              ]}
              xAxis={[
                { scaleType: 'point', data: aggregatedData.data.map((d) => d.label), tickLabelStyle: { fontSize: 12, fill: '#999' } }
              ]}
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

        <Box>
          <Stack direction="row" spacing={3} justifyContent="center">
            {customLegendItems.map((item, idx) => (
              <Stack key={idx} direction="row" alignItems="center" spacing={1}>
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    backgroundColor: item.color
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

      {!aggregatedData.hasData && <Typography sx={{ mt: 2, color: 'gray' }}>No work orders available for the selected date.</Typography>}
    </Card>
  );
};

const customLegendItems = [
  { label: 'Created', color: '#7aa9f7' },
  { label: 'Completed', color: '#7bdcb5' },
  { label: 'Pending', color: '#ACA2E3' }
];

export default ChartOne;
