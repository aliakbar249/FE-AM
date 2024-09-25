import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate, NavLink } from 'react-router-dom';
import { useTheme } from '@mui/material';

// material-ui
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import CircularProgress from '@mui/material/CircularProgress';
import Link from '@mui/material/Link';

// third party
import { IconEye, IconEyeOff } from '@tabler/icons-react';
import Show from 'components/utils/show';
import { pxToRem } from 'utils/pxToRem';

// ============================|| LOGIN ||============================ //
const validationSchema = Yup.object().shape({
  email: Yup.string().email().required('Email is required'),
  password: Yup.string().max(255).required('Password is required'),
});

const defaultValues = { email: 'testing@example.com', password: 'Demo@1234' };
const AuthLogin = ({ ...others }) => {
  const navigate = useNavigate();
  const [isPending, setIsPending] = useState(false);
  const [checked, setChecked] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const { palette } = useTheme();
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: defaultValues,
    resolver: yupResolver(validationSchema),
  });

  const onSubmit = async (data) => {
    await console.log({ username: data.phone, password: data.password });
    navigate('/');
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
          <FormControl fullWidth error={Boolean(errors.email)}>
            <Controller
              name='email'
              control={control}
              render={({ field }) => (
                <TextField
                  id='standard-phone-login'
                  type='email'
                  {...field}
                  label='Email'
                  variant='outlined'
                  color='secondary'
                  helperText={errors.email ? errors.email.message : ''}
                />
              )}
            />
          </FormControl>
        </Grid>
        <Grid item xs={12}>
          <FormControl fullWidth error={Boolean(errors.password)}>
            <Controller
              name='password'
              control={control}
              render={({ field }) => (
                <TextField
                  id='standard-password-login'
                  type={showPassword ? 'text' : 'password'}
                  {...field}
                  label='Password'
                  variant='outlined'
                  color='secondary'
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position='end'>
                        <IconButton
                          aria-label='toggle password visibility'
                          onClick={handleClickShowPassword}
                          onMouseDown={handleMouseDownPassword}
                          edge='end'
                          size='large'
                        >
                          {showPassword ? <IconEye /> : <IconEyeOff />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  helperText={errors.password ? errors.password.message : ''}
                />
              )}
            />
          </FormControl>
          <Stack direction='row' mt={1} alignItems={'center'}>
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
              size='small'
              sx={{ ml: 'auto', textTransform: 'unset', textDecoration: 'underline', fontSize: pxToRem(15) }}
            >
              Forgot Password?
            </Link>
          </Stack>
        </Grid>

        <Grid item xs={12}>
          <Box maxWidth={420} mx='auto'>
            <Button
              disableElevation
              disabled={isPending}
              fullWidth
              size='large'
              type='submit'
              variant='contained'
              sx={{
                background: palette.customColors.primaryGradient,
                textTransform: 'unset',
                '&:hover': {
                  background: 'linear-gradient(45deg, #88510E 10.72%, #A36D2A 60.75%)',
                },
              }}
            >
              <Show.When isTrue={isPending}>
                <CircularProgress size={25} color='grey' sx={{ mr: 1 }} />
              </Show.When>
              Log In
            </Button>
          </Box>
        </Grid>
      </Grid>
    </form>
  );
};

export default AuthLogin;
