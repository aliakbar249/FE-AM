import React, { useMemo } from 'react';
import { LineChart, lineElementClasses, markElementClasses } from '@mui/x-charts/LineChart';
import { Box, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { selectWorkOrders } from '../../../features/workOrders/workOrdersSlice';
import { selectPreventiveMaintenanceData } from '../../../features/preventive-maintenance/preventiveMaintenanceSlice';

const ChartTwo = ({ selectedDate, viewMode }) => {
  const workOrders = useSelector(selectWorkOrders);
  const pmOrders = useSelector(selectPreventiveMaintenanceData);

  const aggregatedData = useMemo(() => {
    const dataMap = {};

    const processOrders = (orders, keyName, dateField) => {
      if (!Array.isArray(orders)) {
        console.error(`Expected an array for ${keyName}, but got:`, orders);
        return;
      }

      orders.forEach((order, index) => {
        if (!order || typeof order !== 'object') {
          console.error(`Invalid order at index ${index} in ${keyName}:`, order);
          return;
        }

        const dateValue = order[dateField];
        if (!dateValue) {
          console.error(`Missing ${dateField} in ${keyName} order at index ${index}:`, order);
          return;
        }

        const date = new Date(dateValue);
        if (isNaN(date.getTime())) {
          console.error(`Invalid date value in ${keyName} order at index ${index}:`, dateValue);
          return;
        }

        const formattedDate = date.toISOString().split('T')[0];
        const formattedMonth = formattedDate.slice(0, 7);

        if (selectedDate) {
          if (viewMode === 'date' && formattedDate !== selectedDate) return;
          if (viewMode === 'month' && formattedMonth !== selectedDate) return;
        }

        let key = viewMode === 'month' ? formattedMonth : formattedDate;

        if (!dataMap[key]) {
          dataMap[key] = { pmOrders: 0, workOrders: 0 };
        }
        dataMap[key][keyName]++;
      });
    };

    processOrders(pmOrders, 'pmOrders', 'createdDate');
    processOrders(workOrders, 'workOrders', 'createdAt');

    if (selectedDate && !dataMap[selectedDate]) {
      dataMap[selectedDate] = { pmOrders: 0, workOrders: 0 };
    }

    const dataKeys = Object.keys(dataMap);
    if (dataKeys.length === 1) {
      const onlyKey = dataKeys[0];
      const onlyDate = new Date(onlyKey);

      if (!isNaN(onlyDate.getTime())) {
        const prevDate = new Date(onlyDate);
        prevDate.setDate(prevDate.getDate() - 1);
        const prevDateStr = prevDate.toISOString().split('T')[0];

        const nextDate = new Date(onlyDate);
        nextDate.setDate(nextDate.getDate() + 1);
        const nextDateStr = nextDate.toISOString().split('T')[0];

        if (!dataMap[prevDateStr]) {
          dataMap[prevDateStr] = { Created: 0, Completed: 0, Pending: 0 };
        }
        if (!dataMap[nextDateStr]) {
          dataMap[nextDateStr] = { Created: 0, Completed: 0, Pending: 0 };
        }
      } else {
        console.error(`Invalid date format for key: ${onlyKey}`);
      }
    }

    return Object.keys(dataMap).map((key) => ({
      label: key,
      pmOrders: dataMap[key]?.pmOrders || 0,
      workOrders: dataMap[key]?.workOrders || 0
    }));
  }, [pmOrders, workOrders, selectedDate, viewMode]);

  return (
    <Box
      sx={{
        background: 'white',
        borderRadius: '8px',
        padding: '20px',
        // boxShadow: '0px 4px 10px rgba(0,0,0,0.1)',
        boxShadow: 3,

        textAlign: 'center'
      }}
    >
      <LineChart
        width={670}
        height={314}
        series={[
          { data: aggregatedData.map((d) => d.pmOrders), label: 'PM Orders', id: 'pmId', labelStyle: { fill: '#999' } },
          { data: aggregatedData.map((d) => d.workOrders), label: 'Work Orders', id: 'woId', labelStyle: { fill: '#999' } }
        ]}
        xAxis={[{ scaleType: 'point', data: aggregatedData.map((d) => d.label), labelStyle: { fill: '#999' } }]}
        sx={{
          [`.${lineElementClasses.root}, .${markElementClasses.root}`]: {
            strokeWidth: 1
          },
          '.MuiLineElement-series-pmId': {
            strokeDasharray: '5 5',
            stroke: 'blue'
          },
          '.MuiLineElement-series-woId': {
            strokeDasharray: '3 4 5 2',
            stroke: 'green'
          },
          [`.${markElementClasses.root}:not(.${markElementClasses.highlighted})`]: {
            fill: '#fff'
          },
          [`& .${markElementClasses.highlighted}`]: {
            stroke: 'none'
          }
        }}
      />
      {aggregatedData.every((d) => d.pmOrders === 0 && d.workOrders === 0) && (
        <Typography sx={{ mt: 2, color: 'gray' }}>No data available for the selected date.</Typography>
      )}
    </Box>
  );
};

export default ChartTwo;
