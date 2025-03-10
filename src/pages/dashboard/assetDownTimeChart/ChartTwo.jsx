import React from 'react';
import { BarChart } from '@mui/x-charts/BarChart';

const ChartTwo = ({ workOrders, selectedDate, viewMode }) => {
  console.log('Checking work orders:', workOrders);

  const processWorkOrders = () => {
    const result = {};

    workOrders.forEach(({ createdAt, asset_or_location_name, asset_downtime }) => {
      const date = new Date(createdAt);
      const month = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`; // YYYY-MM
      const day = `${month}-${String(date.getDate()).padStart(2, '0')}`;

      if (selectedDate && viewMode === 'month' && month !== selectedDate) return;
      if (selectedDate && viewMode === 'date' && day !== selectedDate) return;

      const assetName = asset_or_location_name || 'Unknown';

      if (!result[assetName]) {
        result[assetName] = { asset: assetName, downtime: 0 };
      }

      result[assetName].downtime += parseFloat(asset_downtime) || 0;
    });

    return Object.values(result).sort((a, b) => b.downtime - a.downtime);
  };

  let downtimeData = processWorkOrders();

  if (downtimeData.length === 0) {
    downtimeData = [{ asset: 'No Data', downtime: 0 }];
  }

  return (
    <BarChart
      dataset={downtimeData}
      series={[{ dataKey: 'downtime', color: '#d62728', label: 'Group By Asset' }]}
      xAxis={[{ scaleType: 'band', dataKey: 'asset' }]}
      yAxis={[{ label: 'Downtime (hours)' }]}
      slotProps={{ legend: { hidden: false } }}
      width={600}
      height={350}
    />
  );
};

export default ChartTwo;
