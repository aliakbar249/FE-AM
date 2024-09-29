import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { NavLink } from 'react-router-dom';
import { styled, useTheme } from '@mui/material';

// material-ui
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import CircularProgress from '@mui/material/CircularProgress';
import Link from '@mui/material/Link';

// third party
import Show from 'components/utils/show';
import { pxToRem } from 'utils/pxToRem';
import { useAuth } from 'context/auth-provider';

// @icons
import { IconEye, IconEyeOff } from '@tabler/icons-react';

// Define your styled button
const StyledButton = styled(Button)(({ theme, disabled }) => ({
  disableElevation: true,
  fullWidth: true,
  size: 'large',
  textTransform: 'unset',
  background: disabled ? theme.palette.action.disabled : theme.palette.customColors.primaryGradient,
  '&:hover': {
    background: !disabled ? 'linear-gradient(45deg, #88510E 10.72%, #A36D2A 60.75%)' : 'transparent'
  }
}));

// ============================|| LOGIN ||============================ //
const validationSchema = Yup.object().shape({
  username: Yup.string().required('Username is required'),
  password: Yup.string().max(255).required('Password is required')
});

const defaultValues = { username: 'admin_main', password: 'Demo@1234' };

const AuthLogin = ({ ...others }) => {
  const { login, isPending } = useAuth();
  const { palette } = useTheme();

  const [showPassword, setShowPassword] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: defaultValues,
    resolver: yupResolver(validationSchema)
  });

  const onSubmit = async (data) => {
    await login({ userName: data.username, password: data.password });
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} {...others}>
      <Grid container gap={6}>
        <Grid item xs={12}>
          <FormControl fullWidth error={Boolean(errors.username)}>
            <Controller
              name="username"
              control={control}
              render={({ field }) => (
                <TextField
                  id="standard-username-login"
                  type="text"
                  {...field}
                  label="Username"
                  variant="outlined"
                  color="secondary"
                  helperText={errors.username ? errors.username.message : ''}
                />
              )}
            />
          </FormControl>
        </Grid>
        <Grid item xs={12}>
          <FormControl fullWidth error={Boolean(errors.password)}>
            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <TextField
                  id="standard-password-login"
                  type={showPassword ? 'text' : 'password'}
                  {...field}
                  label="Password"
                  variant="outlined"
                  color="secondary"
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label="toggle password visibility"
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseDownPassword}
                          edge="end"
                          size="large"
                        >
                          {showPassword ? <IconEye /> : <IconEyeOff />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                  helperText={errors.password ? errors.password.message : ''}
                />
              )}
            />
          </FormControl>
          <Stack direction="row" mt={1} alignItems={'center'}>
            {/* <Stack direction='row' alignItems='center' justifyContent='space-between' spacing={1}>
              <FormControlLabel
                sx={{ textDecoration: 'underline', '& .MuiTypography-root': { fontSize: pxToRem(15) } }}
                control={
                  <Checkbox checked={checked} onChange={(event) => setChecked(event.target.checked)} name='checked' color='secondary' />
                }
                label='Remember Password'
              />
            </Stack> */}
            <Link
              component={NavLink}
              color={palette.mode === 'light' ? 'secondary' : 'primary'}
              size="small"
              sx={{ ml: 'auto', textTransform: 'unset', textDecoration: 'underline', fontSize: pxToRem(15) }}
            >
              Forgot Password?
            </Link>
          </Stack>
        </Grid>

        <Grid item xs={12}>
          <Box maxWidth={420} mx="auto">
            <StyledButton fullWidth size="large" type="submit" variant="contained" disabled={isPending}>
              <Show.When isTrue={isPending}>
                <CircularProgress size={25} color="grey" sx={{ mr: 1 }} />
              </Show.When>
              Log In
            </StyledButton>
          </Box>
        </Grid>
      </Grid>
    </form>
  );
};

export default AuthLogin;
