import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { NavLink } from 'react-router-dom';

// material-ui
import FormControl from '@mui/material/FormControl';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid2';
import CircularProgress from '@mui/material/CircularProgress';
import Link from '@mui/material/Link';
import { StyledButton } from 'components/mui/gradient-button';

// third party
import Show from 'components/utils/show';
import { pxToRem } from 'utils/pxToRem';
import { useAuth } from 'context/auth-provider';

// @icons
import { IconEye, IconEyeOff } from '@tabler/icons-react';

// ============================|| LOGIN ||============================ //
const validationSchema = Yup.object().shape({
  username: Yup.string().required('Username is required'),
  password: Yup.string().max(255).required('Password is required')
});

const defaultValues = { username: '', password: '' };

const AuthLogin = ({ ...others }) => {
  const { login, isPending } = useAuth();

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
      <Grid container gap={3}>
        <Grid size={12}>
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
                  color="secondary"
                  variant="outlined"
                  helperText={errors.username ? errors.username.message : ''}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      bgcolor: (theme) => (theme.palette.mode === 'dark' ? 'background.default' : 'common.white')
                    }
                  }}
                />
              )}
            />
          </FormControl>
        </Grid>
        <Grid size={12}>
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
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      bgcolor: (theme) => (theme.palette.mode === 'dark' ? 'background.default' : 'common.white')
                    }
                  }}
                  slotProps={{
                    input: {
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
                    }
                  }}
                  helperText={errors.password ? errors.password.message : ''}
                />
              )}
            />
          </FormControl>
          <Stack direction="row" mt={1} alignItems={'center'}>
            <Link
              component={NavLink}
              color={'text.primary'}
              underline="hover"
              size="small"
              sx={{ ml: 'auto', fontWeight: 600, fontSize: pxToRem(15), fontStyle: 'italic' }}
            >
              Forgot Password?
            </Link>
          </Stack>
        </Grid>
        <Grid size={12}>
          <Stack alignItems={'flex-end'}>
            <StyledButton size="large" type="submit" variant="contained" disabled={isPending} sx={{ width: '100%' }}>
              <Show.When isTrue={isPending}>
                <CircularProgress size={25} color="grey" sx={{ mr: 1 }} />
              </Show.When>
              Log In
            </StyledButton>
          </Stack>
        </Grid>
      </Grid>
    </form>
  );
};

export default AuthLogin;
