import React, { useMemo } from 'react';
import { LineChart } from '@mui/x-charts/LineChart';
import { Box, Card, Typography } from '@mui/material';
import { ResponsiveContainer } from 'recharts';

const ChartOne = ({ workOrders, viewMode, selectedDate }) => {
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
      // variant="outlined"
      //   sx={{
      //     background: 'white',
      //     borderRadius: '10px',
      //     padding: '20px',
      //     boxShadow: '0px 4px 10px rgba(0,0,0,0.1)',
      //     textAlign: 'center'
      //   }}
      variant="outlined"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        borderRadius: "8px",
        p: 2,
        boxShadow: 1,
        width: '100%',
        height: '100%'
      }}
    >

      <ResponsiveContainer width="100%" height={319}>

      <LineChart
        series={[
          { data: aggregatedData.data.map((d) => d.Created), label: 'Created', color: 'blue' },
          { data: aggregatedData.data.map((d) => d.Completed), label: 'Completed', color: 'green' },
          { data: aggregatedData.data.map((d) => d.Pending), label: 'Pending', color: 'orange' }
        ]}
        xAxis={[{ scaleType: 'point', data: aggregatedData.data.map((d) => d.label) }]}
        width={900}
        height={"100%"}
      />


      </ResponsiveContainer>
     
      {!aggregatedData.hasData && <Typography sx={{ mt: 2, color: 'gray' }}>No work orders available for the selected date.</Typography>}
    </Card>
  );
};

export default ChartOne;
