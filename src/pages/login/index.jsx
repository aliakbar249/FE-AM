import React from 'react';

// @mui
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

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
            height: '80vh',
            boxShadow: 3,
            overflow: 'hidden',
            marginBlockEnd: '50px',
            // boxShadow: 5,
            // boxShadow: '0px 8px 10px rgba(0, 0, 0, 0.35)',
            //  boxShadow: '12px 8px 10px rgba(0, 0, 0, 0.35)',
             boxShadow: '0px 0px 6px 2px rgba(0, 0, 0, 0.35)'
          }}
        >
          {/* left part / login part */}

          <Box
            sx={{
              bgcolor: 'rgb(240, 240, 240)',
              // padding: 5,
              width: '37.7%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: "-70px",
              '@media (max-width: 768px)': {
                width: '100%',
              },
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
              <Box
                sx={{
                  backgroundColor: 'white', // soft background
                  // padding: 2,
                  width: "100px",
                  height: "100px",
                  marginBottom: "34px",
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 2,
                  marginInline: "auto",
                  transition: 'all 0.3s',
                  '&:hover': {
                    transform: 'scale(1.05)',
                    boxShadow: 4
                  }
                }}
              >
                <AccountCircleIcon variant="contained" sx={{ fontSize: 100, color: '#1668B2' }} />
              </Box>


              {/* <Box>
                <AccountCircleIcon sx={{ marginBottom: '30px', fontWeight: '700', fontSize: '60px' }} /> */}
                {/* <Typography variant="h3" color="dark" textAlign="center" sx={{ marginBottom: '30px', fontWeight: '700' }}>
                  Login
                </Typography> */}
              {/* </Box> */}


              <Box>
                <AuthLogin />
              </Box>
            </Box>
          </Box>

          {/* right part / feature part */}

          <Box
          className="feature-part"
            sx={{
              // bgcolor: 'rgb(255, 255, 255)',
              width: '62.3%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: "100%",
              '@media (max-width: 768px)': {
                display: 'none',
              },
            }}
          >
            <Box
              sx={{
                // bgcolor: 'pink',
                height: '100%',
                width: '100%'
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
