import React, { useMemo } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, Typography, Box, CircularProgress } from '@mui/material';
import { useSelector } from 'react-redux';
import {
  selectPreventiveMaintenanceData,
  selectPreventiveMaintenanceLoading
} from '../../../features/preventive-maintenance/preventiveMaintenanceSlice';

const ScatterChartK = ({ isLoading }) => {
  const pmData = useSelector(selectPreventiveMaintenanceData);
  const loading = useSelector(selectPreventiveMaintenanceLoading) || isLoading;

  const chartData = useMemo(() => {
    const currentDate = new Date();
    const fiveMonthsAgo = new Date();
    fiveMonthsAgo.setMonth(currentDate.getMonth() - 5);

    const pendingData = [];
    const generatedData = [];
    const months = [];

    for (let i = 0; i < 6; i++) {
      const date = new Date();
      date.setMonth(currentDate.getMonth() - i);
      months.unshift(date.toISOString().slice(0, 7)); // YYYY-MM
    }

    const monthlyCounts = {};
    months.forEach((month, index) => {
      monthlyCounts[month] = {
        pending: 0,
        generated: 0,
        monthIndex: index + 1
      };
    });

    if (Array.isArray(pmData)) {
      pmData.forEach((pm) => {
        if (pm && pm.createdDate) {
          const pmMonth = new Date(pm.createdDate).toISOString().slice(0, 7);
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

    Object.entries(monthlyCounts).forEach(([month, counts]) => {
      pendingData.push({
        x: counts.monthIndex,
        y: counts.pending,
        month,
        pending: counts.pending,
        generated: counts.generated
      });
      generatedData.push({
        x: counts.monthIndex,
        y: counts.generated,
        month,
        pending: counts.pending,
        generated: counts.generated
      });
    });

    return {
      pendingData,
      generatedData,
      months
    };
  }, [pmData]);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const month = payload[0].payload.month;
      const displayMonth = new Date(month + '-01').toLocaleString('default', { month: 'long', year: 'numeric' });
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
          PM by Status
        </Typography>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px' }}>
          <CircularProgress sx={{ color: '#1968B2' }} />
        </Box>
      ) : (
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
      )}
    </Card>
  );
};

export default ScatterChartK;
