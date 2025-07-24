import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList
} from 'recharts';
import { Card, Typography, Box, CircularProgress } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import {
  fetchFailureCauses,
  selectFailureCauseData,
  selectFailureCauseLoading
} from 'features/failure-causes/failureCauseSlice';

const TopFailureCausesChart = () => {
  const dispatch = useDispatch();
  const data = useSelector(selectFailureCauseData);
  const isPending = useSelector(selectFailureCauseLoading);

  React.useEffect(() => {
    dispatch(fetchFailureCauses());
  }, [dispatch]);

  // Map backend data to chart format
  const chartData = React.useMemo(() => {
    if (Array.isArray(data) && data.length > 0) {
      const counts = {};
      data.forEach(item => {
        const cause = item.name || item.cause || item.title || 'Unknown';
        counts[cause] = (counts[cause] || 0) + 1;
      });
      // Convert to array and sort by count descending
      return Object.entries(counts)
        .map(([cause, count]) => ({ cause, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5); // Top 5
    }
    return [];
  }, [data]);

  return (
    <Card
      className="dashboard-card"
      variant="outlined"
      sx={{
        boxShadow: 3,
        borderRadius: '8px',
        p: 2
      }}
    >
      <Box display="flex" alignItems="center" textAlign="center" mb={1}>
        <Typography
          variant="subtitle2"
          sx={{ fontWeight: 500, flexGrow: 1, fontSize: 14 }}
        >
          Top Failure Causes
        </Typography>
      </Box>
      <div className="dashboard-chart">
        {isPending ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: 280
            }}
          >
            <CircularProgress />
          </Box>
        ) : chartData.length === 0 ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: 280
            }}
          >
            <Typography variant="body2" color="text.secondary">
              No data available
            </Typography>
          </Box>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                type="number"
                allowDecimals={false}
                tick={{ fontSize: 12 }}
              />
              <YAxis
                dataKey="cause"
                type="category"
                width={100}
                tick={{ fontSize: 13 }}
              />
              <Tooltip
                formatter={(value) => `${value}`}
                labelStyle={{ fontSize: 13 }}
              />
              <Bar
                dataKey="count"
                fill="#ef4a47ff"
                name="Count"
                barSize={20}
              >
                <LabelList
                  dataKey="count"
                  position="right"
                  fill="#fff"
                  fontSize={12}
                  formatter={(val) => `${val}`}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </Card>
  );
};

export default TopFailureCausesChart;
