import React, { useMemo } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, Typography, Box } from '@mui/material';

import { useWorkOrder } from '../../preventive-maintenance/context';

const ScatterChartK = () => {
  const { rawData } = useWorkOrder();
  const pmOrders = rawData;

  // Process PM data to track generated vs pending by month
  const chartData = useMemo(() => {
    // Get the current date and calculate 5 months back
    const currentDate = new Date();
    const fiveMonthsAgo = new Date();
    fiveMonthsAgo.setMonth(currentDate.getMonth() - 5);

    // Create arrays to hold pending and generated data
    const pendingData = [];
    const generatedData = [];

    // Create a map for the last 5 months
    const months = [];
    for (let i = 0; i < 6; i++) {
      const date = new Date();
      date.setMonth(currentDate.getMonth() - i);
      months.unshift(date.toISOString().slice(0, 7)); // Format: YYYY-MM
    }

    // Initialize counts for each month
    const monthlyCounts = {};
    months.forEach((month, index) => {
      monthlyCounts[month] = {
        pending: 0,
        generated: 0,
        monthIndex: index + 1 // Use as x-axis value (1-6)
      };
    });

    // Count PMs by month and status
    if (Array.isArray(pmOrders)) {
      pmOrders.forEach((pm) => {
        if (pm && pm.createdDate) {
          const pmMonth = new Date(pm.createdDate).toISOString().slice(0, 7);

          // Only count if within our 5-month window
          if (monthlyCounts[pmMonth]) {
            if (pm.generated_status === true) {
              monthlyCounts[pmMonth].generated++;
            } else {
              monthlyCounts[pmMonth].pending++;
            }
          }
        }
      });
    }

    // Convert to format suitable for scatter chart
    Object.entries(monthlyCounts).forEach(([month, counts]) => {
      pendingData.push({
        x: counts.monthIndex,
        y: counts.pending,
        month: month,
        pending: counts.pending,
        generated: counts.generated
      });

      generatedData.push({
        x: counts.monthIndex,
        y: counts.generated,
        month: month,
        pending: counts.pending,
        generated: counts.generated
      });
    });

    return {
      pendingData,
      generatedData,
      months
    };
  }, [pmOrders]);

  // Custom tooltip to show month name and both pending & generated values
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      // Get the month from the first item
      const month = payload[0].payload.month;

      // Format month for display (convert YYYY-MM to Month name)
      const displayMonth = new Date(month + '-01').toLocaleString('default', { month: 'long', year: 'numeric' });

      // Get pending and generated values - they're now included in both datasets
      const pending = payload[0].payload.pending;
      const generated = payload[0].payload.generated;

      return (
        <div style={{ backgroundColor: '#fff', padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}>
          <p style={{ color: 'text.primary', marginBottom: '5px' }}>{displayMonth}</p>
          <p style={{ color: '#8884d8', margin: '3px 0' }}>{`Pending: ${pending}`}</p>
          <p style={{ color: '#82ca9d', margin: '3px 0' }}>{`Generated: ${generated}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card
      className="dashboard-card"
      variant="outlined"
      sx={{
        borderRadius: '8px',
        p: 2,
        boxShadow: 3,
        maxWidth: 600
      }}
    >
      <Box display="flex" alignItems="center" textAlign="center" mb={1}>
        <Typography variant="subtitle2" sx={{ fontWeight: 500, flexGrow: 1, fontSize: 14 }}>
          PM by Status (Last 5 Months)
        </Typography>
      </Box>

      <div className="dashboard-chart">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart>
            <CartesianGrid stroke="#e0e0e0" />
            <XAxis
              type="number"
              dataKey="x"
              name="Month"
              domain={[0.5, 6.5]}
              ticks={[1, 2, 3, 4, 5, 6]}
              tickFormatter={(value) => {
                const monthIndex = value - 1;
                return chartData.months[monthIndex]
                  ? new Date(chartData.months[monthIndex] + '-01').toLocaleString('default', { month: 'short' })
                  : '';
              }}
              tick={{ fontSize: 12 }}
            />
            <YAxis type="number" dataKey="y" name="Count" tick={{ fontSize: 12 }} allowDecimals={false} />
            <ZAxis type="number" range={[60]} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Scatter
              name="Pending"
              data={chartData.pendingData}
              fill="#8884d8"
              line={{ stroke: '#8884d8', strokeWidth: 2 }}
              shape="circle"
              legendType="circle"
            />
            <Scatter
              name="Generated"
              data={chartData.generatedData}
              fill="#82ca9d"
              line={{ stroke: '#82ca9d', strokeWidth: 2 }}
              shape="diamond"
              legendType="diamond"
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default ScatterChartK;
