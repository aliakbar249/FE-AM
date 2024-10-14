import * as React from 'react';

// @mui
import { Autocomplete as MuiAutoComplete } from '@mui/material';
import TextField from '@mui/material/TextField';
import CardContent from '@mui/material/CardContent';
import Popper from '@mui/material/Popper';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Grow from '@mui/material/Grow';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import { useTheme } from '@mui/material';

export default function Autocomplete({ buttonProps, autoCompleteProps, minWidth }) {
  const {
    palette: { mode }
  } = useTheme();

  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef(null);

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event) => {
    if (anchorRef.current && anchorRef.current.contains(event.target)) {
      return;
    }

    setOpen(false);
  };

  return (
    <>
      <Box>
        <Button
          size="small"
          disableRipple
          variant="outlined"
          ref={anchorRef}
          id="composition-button"
          aria-controls={open ? 'composition-menu' : undefined}
          aria-expanded={open ? 'true' : undefined}
          aria-haspopup="true"
          onClick={handleToggle}
          color={mode === 'dark' ? 'secondary' : 'primary'}
          {...buttonProps}
        />
      </Box>

      <Popper
        open={open}
        anchorEl={anchorRef.current}
        role={undefined}
        placement="bottom-start"
        transition
        disablePortal
        sx={{ minWidth: minWidth ? minWidth : '600px', zIndex: 10, maxWidth: '600px' }}
      >
        {({ TransitionProps, placement }) => (
          <Grow
            {...TransitionProps}
            style={{
              transformOrigin: placement === 'bottom-start' ? 'left top' : 'left bottom'
            }}
          >
            <Paper elevation={4}>
              <ClickAwayListener onClickAway={handleClose}>
                <CardContent>
                  <MuiAutoComplete
                    size="small"
                    renderInput={(params) => <TextField size="small" {...params} placeholder="Search" />}
                    {...autoCompleteProps}
                  />
                </CardContent>
              </ClickAwayListener>
            </Paper>
          </Grow>
        )}
      </Popper>
    </>
  );
}

// !Example for rendering the selected values
// renderTags={(value, getTagProps) =>
//   value.map((option, index) => {
//     console.log('renderOption', option);
//     const { key, ...tagProps } = getTagProps({ index });
//     return <Chip variant="outlined" label={option.title} key={key} {...tagProps} />;
//   })
// }
