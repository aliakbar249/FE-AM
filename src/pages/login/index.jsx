import React from 'react';

// @mui
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

// @project
import Wrapper from './wrapper';
import AuthLogin from './form';
import { Box } from '@mui/material';
import Feature from './feature-slider';
import LogoContainer from 'components/logo-container';

const Login = () => {
  return (
    <>
      <Wrapper>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-evenly',
            bgcolor: 'white',
            borderRadius: '32px',
            width: '68%',
            height: '80vh',
            boxShadow: 3,
            overflow: 'hidden',
            marginBlockEnd: '50px',
            boxShadow: '0px 0px 6px 2px rgba(0, 0, 0, 0.35)'
          }}
        >
          {/* left part / login part */}

          <Box
            sx={{
              bgcolor: 'rgb(240, 240, 240)',
              width: '37.7%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: '-50px',
              '@media (max-width: 1030px)': {
                width: '100%'
              }
            }}
          >
            <Box
              sx={{
                maxWidth: '360px',
                marginY: 'auto',
                padding: 3,
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <Box>
                <Box
                  className="form-profile"
                  sx={{
                    backgroundColor: 'white',
                    width: '100px',
                    height: '100px',
                    marginBottom: '34px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 2,
                    marginInline: 'auto',
                    transition: 'all 0.3s',
                    '&:hover': {
                      transform: 'scale(1.05)',
                      boxShadow: 4
                    },
                    '@media (max-width: 1030px)': {
                      display: 'none'
                    }
                  }}
                >
                  <AccountCircleIcon variant="contained" sx={{ fontSize: 100, color: '#1668B2' }} />
                </Box>

                <Box
                  className="form-logo"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 3.5,
                    '@media (min-width:1030px)': {
                      display: 'none'
                    }
                  }}
                >
                  <LogoContainer sx={{ width: 160 }} />
                </Box>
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
              width: '62.3%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              '@media (max-width: 1030px)': {
                display: 'none'
              }
            }}
          >
            <Feature />
          </Box>
        </Box>
      </Wrapper>
    </>
  );
};

export default Login;
