import React, { useMemo } from 'react';
import { BarChart } from '@mui/x-charts/BarChart';
import { useSelector } from 'react-redux';
import { selectWorkOrders } from '../../../features/workOrders/workOrdersSlice';

const ChartTwo = ({ selectedDate, viewMode }) => {
  const workOrders = useSelector(selectWorkOrders);

  const downtimeData = useMemo(() => {
    const result = {};

    workOrders.forEach(({ createdAt, asset_or_location_name, asset_downtime }) => {
      const date = new Date(createdAt);
      const month = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const day = `${month}-${String(date.getDate()).padStart(2, '0')}`;

      if (selectedDate && viewMode === 'month' && month !== selectedDate) return;
      if (selectedDate && viewMode === 'date' && day !== selectedDate) return;

      const assetName = asset_or_location_name || 'Unknown';

      if (!result[assetName]) {
        result[assetName] = { asset: assetName, downtime: 0 };
      }

      result[assetName].downtime += parseFloat(asset_downtime) || 0;
    });

    const sortedData = Object.values(result)
      .sort((a, b) => b.downtime - a.downtime)
      .slice(0, 15);

    return sortedData.length === 0 ? [{ asset: 'No Data', downtime: 0 }] : sortedData;
  }, [workOrders, selectedDate, viewMode]);

  return (
    <BarChart
      sx={{ boxShadow: 1 }}
      dataset={downtimeData}
      series={[{ dataKey: 'downtime', color: '#d62728', label: 'Group By Asset', tickLabelStyle: { fontSize: 12, fill: '#999' } }]}
      xAxis={[
        {
          scaleType: 'band',
          dataKey: 'asset',
          label: 'Top 15 Assets',
          labelStyle: { fill: '#999' },
          tickLabelStyle: { fontSize: 12, fill: '#999' }
        }
      ]}
      yAxis={[{ label: 'Downtime (hours)', labelStyle: { fill: '#999' }, tickLabelStyle: { fontSize: 12, fill: '#999' } }]}
      slotProps={{ legend: { hidden: false }, labelStyle: { fill: '#999' } }}
      width={500}
      height={320}
    />
  );
};

export default ChartTwo;
