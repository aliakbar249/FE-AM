import React from 'react';
import { BarChart } from '@mui/x-charts/BarChart';

const ChartTwo = ({ workOrders, selectedDate, viewMode }) => {
  console.log('checking wokr order', workOrders);
  const processWorkOrders = () => {
    const result = {};
    const allDates = new Set();

    workOrders.forEach(({ createdAt, workorder_type }) => {
      const date = new Date(createdAt);
      const month = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`; // YYYY-MM
      const day = `${month}-${String(date.getDate()).padStart(2, '0')}`; // YYYY-MM-DD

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

    return finalData;
  };

  const balanceSheet = processWorkOrders();

  return (
    <BarChart
      dataset={balanceSheet}
      series={[
        { dataKey: 'corrective', stack: 'workorders', color: '#2ca02c', label: 'Planned' },
        { dataKey: 'preventive', stack: 'workorders', color: '#d62728', label: 'Unplanned' }
      ]}
      xAxis={[{ scaleType: 'band', dataKey: 'date' }]}
      slotProps={{ legend: { hidden: false } }}
      width={600}
      height={350}
    />
  );
};

export default ChartTwo;
