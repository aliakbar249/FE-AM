import * as React from 'react';
import { LineChart, lineElementClasses, markElementClasses } from '@mui/x-charts/LineChart';
import { Card, CardContent, Typography } from '@mui/material';

const createdData = [0, 1, 0];
const completedData = [0, 0, 0];
const xLabels = ['12/12/2025', '2/13/2025', '2/17/2025'];

export default function WorkOrdersChart() {
  return (
    <Card>
      <CardContent>
        <Typography variant="h6">Created vs. Completed</Typography>
        <LineChart
          width={500}
          height={300}
          series={[
            { data: createdData, label: 'Created', id: 'createdId' },
            { data: completedData, label: 'Completed', id: 'completedId' }
          ]}
          xAxis={[{ scaleType: 'point', data: xLabels }]}
          sx={{
            [`.${lineElementClasses.root}, .${markElementClasses.root}`]: {
              strokeWidth: 1
            },
            '.MuiLineElement-series-createdId': {
              strokeDasharray: '5 5'
            },
            '.MuiLineElement-series-completedId': {
              strokeDasharray: '3 4 5 2'
            },
            [`.${markElementClasses.root}:not(.${markElementClasses.highlighted})`]: {
              fill: '#fff'
            },
            [`& .${markElementClasses.highlighted}`]: {
              stroke: 'none'
            }
          }}
        />
      </CardContent>
    </Card>
  );
}
