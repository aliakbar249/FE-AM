import React from 'react';

// @mui
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';

// @project
import Wrapper from './wrapper';
import AuthLogin from './form';

const Login = () => {
  return (
    <Wrapper>
      <Card
        sx={{
          borderRadius: '20px',
          px: 4,
          width: '100%',
          maxWidth: 'sm',
          bgcolor: (theme) => (theme.palette.mode === 'dark' ? theme.palette.background.paper : '#ededed'),
          boxShadow: 'rgba(100, 100, 111, 0.2) 0px 7px 29px 0px'
        }}
      >
        <CardHeader
          title={
            <Typography color="primary" variant="h4">
              Welcome Back!
            </Typography>
          }
          subheader={<Typography variant="p">Let’s get you to your Work Order!</Typography>}
        />
        <CardContent sx={{ pb: 0 }}>
          <AuthLogin />
        </CardContent>
      </Card>
    </Wrapper>
  );
};

export default Login;
