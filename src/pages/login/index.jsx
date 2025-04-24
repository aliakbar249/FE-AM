import React from 'react';

// @mui
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';

// @project
import Wrapper from './wrapper';
import AuthLogin from './form';
import { Box } from '@mui/material';
import Feature from './feature-slider';

const Login = () => {
  return (
    <>
      {/* <Wrapper>
      <Card
        sx={{
          borderRadius: '20px',
          px: 4,
          width: '100%',
          maxWidth: 'sm',
          bgcolor: (theme) => (theme.palette.mode === 'dark' ? theme.palette.background.paper : '#ededed'),
          bgcolor: "orange",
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
    </Wrapper> */}

      <Wrapper>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-evenly',
            bgcolor: 'white',
            borderRadius: '32px',
            width: '60%',
            height: '70vh',
            boxShadow: 3,
            overflow: "hidden",
            // bgcolor: 'blue'
          }}
        >
          {/* left part / login part */}

          <Box
            sx={{
              bgcolor: 'rgb(232, 232, 232)',
              // padding: 5,
              width: "35%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",

            }}
          >
            <Box
              sx={{
                maxWidth: '320px',
                marginY: 'auto',
                padding: 3,
                display: 'flex',
                flexDirection: 'column'
                // bgcolor: 'orange'
              }}
            >
              <Box>
                <Typography variant="h3" color="dark" textAlign="center" sx={{ marginBottom: '30px', fontWeight: '700' }}>
                  Login
                </Typography>
              </Box>
              <Box>
                <AuthLogin />
              </Box>
            </Box>
          </Box>

          {/* right part / feature part */}

          <Box
            sx={{
              // bgcolor: 'rgb(133, 85, 85)',
              width: "65%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              

            }}
          >
            <Box
              sx={{
                // bgcolor: 'pink',
                height: '100%',
                width: '80%',
              }}
            >
              <Feature />
            </Box>
          </Box>
        </Box>
      </Wrapper>
    </>
  );
};

export default Login;
