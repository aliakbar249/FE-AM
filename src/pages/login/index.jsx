import React from 'react';

// @mui
import Box from '@mui/material/Box';

// @project
import Wrapper from './wrapper';
import AuthLogin from './form';
import { Heading, SubHeading } from 'components/heading';
import { pxToRem } from 'utils/pxToRem';

const Login = () => {
  return (
    <Wrapper>
      <Heading textAlign='center' fontWeight={'bold'} sx={{ textDecoration: 'underline', fontSize: pxToRem(23) }}>
        Login to Account
      </Heading>
      <SubHeading textAlign='center' mt={2} mb={4} fontWeight={200} fontSize={pxToRem(15)} sx={{ textDecoration: 'underline' }}>
        Please enter your email and password to continue
      </SubHeading>
      <Box mt={4}>
        <AuthLogin />
      </Box>
    </Wrapper>
  );
};

export default Login;
