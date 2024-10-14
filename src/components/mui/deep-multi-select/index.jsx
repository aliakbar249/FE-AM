import React, { useState } from 'react';

// @mui
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Popper from '@mui/material/Popper';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Grow from '@mui/material/Grow';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import CircularProgress from '@mui/material/CircularProgress';

// icons
import ClearIcon from '@mui/icons-material/Clear';

const MultiSelectWithPopper = ({ buttonProps, minWidth, maxWidth, autoCompleteProps, loading }) => {
  const [open, setOpen] = useState(false);
  const [selectOpen, setSelectOpen] = useState(false);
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

  const handleClearSelection = (event) => {
    event.stopPropagation();
    autoCompleteProps.onChange(event, []);
  };

  const handleSelectOpen = () => {
    setSelectOpen(true);
  };

  const handleSelectClose = () => {
    setSelectOpen(false);
  };

  const renderMenuItems = (items, level = 0) => {
    return items.flatMap((item) => [
      <MenuItem key={item._id} value={item._id} style={{ paddingLeft: `${level * 20}px` }}>
        <Checkbox checked={autoCompleteProps?.value?.includes(item._id)} />
        <ListItemText primary={item.name} />
      </MenuItem>,
      ...(item.children ? renderMenuItems(item.children, level + 1) : [])
    ]);
  };

  const getSelectedItemNames = (items = autoCompleteProps.options) => {
    let names = [];

    const searchItems = (items) => {
      items.forEach((item) => {
        if (autoCompleteProps.value.includes(item._id)) {
          names.push(item.name);
        }
        if (item.children) {
          searchItems(item.children);
        }
      });
    };

    searchItems(items);
    return names;
  };

  return (
    <>
      <Box>
        <Button
          size="small"
          disableRipple
          variant="outlined"
          ref={anchorRef}
          aria-controls={open ? 'menu' : undefined}
          aria-expanded={open ? 'true' : undefined}
          aria-haspopup="true"
          onClick={handleToggle}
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
        sx={{ minWidth: minWidth || '400px', maxWidth: maxWidth || '400px', zIndex: 10 }}
      >
        {({ TransitionProps, placement }) => (
          <Grow
            {...TransitionProps}
            style={{
              transformOrigin: placement === 'bottom-start' ? 'left top' : 'left bottom'
            }}
          >
            <Paper elevation={4}>
              <ClickAwayListener
                onClickAway={(e) => {
                  if (!selectOpen) handleClose(e);
                }}
              >
                <Box>
                  <CardContent>
                    <FormControl fullWidth size="small">
                      <InputLabel>Items</InputLabel>
                      <Select
                        label="Items"
                        size="small"
                        multiple
                        onOpen={handleSelectOpen}
                        onClose={handleSelectClose}
                        renderValue={(selectedItems) => {
                          const selectedNames = getSelectedItemNames();
                          return (
                            <Box
                              display="flex"
                              justifyContent="space-between"
                              alignItems="center"
                              sx={{
                                overflow: 'hidden',
                                whiteSpace: 'nowrap',
                                textOverflow: 'ellipsis',
                                maxWidth: 'calc(100% - 4px)',
                                fontSize: 'inherit'
                              }}
                            >
                              <Box>
                                {selectedNames.map((name, index) => (
                                  <Chip
                                    size="small"
                                    key={name} // Use name as key since IDs can repeat across levels
                                    label={name}
                                    sx={{ marginLeft: index === 0 ? '0' : '2px' }}
                                  />
                                ))}
                              </Box>

                              {selectedItems.length > 0 && (
                                <IconButton size="small" onMouseDown={handleClearSelection}>
                                  <ClearIcon fontSize="10" />
                                </IconButton>
                              )}
                            </Box>
                          );
                        }}
                        {...autoCompleteProps}
                        onChange={(event) => autoCompleteProps.onChange(event, event.target.value)}
                        disabled={loading} // Disable Select when loading
                        IconComponent={loading ? () => <CircularProgress /> : undefined} // Show CircularProgress when loading
                      >
                        {renderMenuItems(autoCompleteProps.options)}
                      </Select>
                    </FormControl>
                  </CardContent>
                </Box>
              </ClickAwayListener>
            </Paper>
          </Grow>
        )}
      </Popper>
    </>
  );
};

export default MultiSelectWithPopper;
