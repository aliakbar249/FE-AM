import React from 'react';
import { Typography, Stack, Card, CardContent } from '@mui/material';
import JobPlanPage from './form';

const JobPlan = () => {
  return (
    <Card sx={{ mt: 4 }}>
      <CardContent>
        <Stack spacing={2}>
          <Typography variant="h4">Job Plan</Typography>
          <hr />
          <JobPlanPage />
        </Stack>
      </CardContent>
    </Card>
  );
};

export default JobPlan;
