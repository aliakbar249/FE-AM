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
                      height: 42,
                      bgcolor: (theme) => (theme.palette.mode === 'dark' ? theme.palette.background.default : theme.palette.common.white),
                      borderRadius: '8px',
                      overflow: 'hidden',
                      '& input': {
                        // padding: '8px 12px',
                        color: '#333' // text color
                      },
                      '& input:-webkit-autofill': {
                        WebkitBoxShadow: '0 0 0 1000px white inset',
                        transition: 'background-color 5000s ease-in-out 0s'
                      },
                      '& fieldset': {
                        // borderColor: 'transparent'
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#999'
                      }
                    },

                    '& label': {
                      top: '50%',
                      transform: 'translateY(-50%)',
                      fontSize: '0.9rem',
                      fontWeight: '500',
                      paddingLeft: '16px',
                      transition: 'all 0.2s ease-in-out'
                    },
                    '& label.MuiInputLabel-shrink': {
                      top: '-8px',
                      paddingLeft: '22px',

                      transform: 'translateY(0%) scale(0.75)'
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
                      height: 42,
                      bgcolor: (theme) => (theme.palette.mode === 'dark' ? theme.palette.background.default : theme.palette.common.white),
                      borderRadius: '8px',
                      overflow: 'hidden',
                      '& input': {
                        // padding: '8px 12px',
                        color: '#333' // text color
                      },
                      '& input:-webkit-autofill': {
                        WebkitBoxShadow: '0 0 0 1000px white inset',
                        transition: 'background-color 5000s ease-in-out 0s'
                      },
                      '& fieldset': {
                        // borderColor: 'transparent'
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#999'
                      }
                    },

                    '& label': {
                      top: '50%',
                      transform: 'translateY(-50%)',
                      fontSize: '0.9rem',
                      fontWeight: '500',
                      paddingLeft: '16px',
                      transition: 'all 0.2s ease-in-out'
                    },
                    '& label.MuiInputLabel-shrink': {
                      top: '-8px',
                      paddingLeft: '22px',

                      transform: 'translateY(0%) scale(0.75)'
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
                            color='#175EA1'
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
              color={'#1668B2'}
              underline="hover"
              size="small"
              sx={{ ml: 'auto', fontWeight: 600, fontSize: pxToRem(15), fontStyle: 'italic' }}
            >
              Forgot Password?
            </Link>
          </Stack>
        </Grid>
        <Grid size={12}>
          <Stack>
            <StyledButton
              size="large"
              type="submit"
              variant="contained"
              disabled={isPending}
              sx={{
                width: '100%',
                backgroundColor: "red",
                height: 42,
                transition: 'all 0.25s ease-in-out',
                transform: isPending ? 'scale(0.98)' : 'scale(1)',
                opacity: isPending ? 0.8 : 1,
                pointerEvents: isPending ? 'none' : 'auto',
                '&:hover': {
                  transform: 'scale(1.03)',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
                },
                '&:active': {
                  transform: 'scale(0.96)'
                }
              }}
            >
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
