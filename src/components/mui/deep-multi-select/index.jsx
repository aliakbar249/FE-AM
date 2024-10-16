import React, { useState } from 'react';

// @mui
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';
import Popper from '@mui/material/Popper';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Grow from '@mui/material/Grow';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import CircularProgress from '@mui/material/CircularProgress';
import InputAdornment from '@mui/material/InputAdornment';
import Chip from '@mui/material/Chip'; // Import Chip component

// icons
import ClearIcon from '@mui/icons-material/Clear';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

const MultiSelectWithPopper = ({ buttonProps, minWidth, maxWidth, autoCompleteProps, loading }) => {
  const [open, setOpen] = useState(false);
  const [secondMenuOpen, setSecondMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState(''); // State for search input
  const anchorRef = React.useRef(null);
  const textFieldRef = React.useRef(null);

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event) => {
    if (anchorRef.current && anchorRef.current.contains(event.target)) {
      return;
    }
    setOpen(false);
    setSecondMenuOpen(false);
  };

  const handleClearSelection = (event) => {
    event.stopPropagation();
    autoCompleteProps.onChange(event, []); // Clear selections
    setSearchValue(''); // Clear search input
  };

  const handleTextFieldFocus = () => {
    setSecondMenuOpen(true);
  };

  const handleSecondMenuClose = () => {
    setSecondMenuOpen(false);
  };

  const handleSelection = (_id) => {
    if (autoCompleteProps.value.includes(_id)) {
      const newValue = autoCompleteProps?.value?.filter((item) => item !== _id);
      autoCompleteProps.onChange(null, newValue);
    } else {
      autoCompleteProps.onChange(null, [...autoCompleteProps.value, _id]);
    }
  };

  // Filtering function
  const filterItems = (items, query) => {
    return items?.filter((item) => {
      const matches = item.name.toLowerCase().includes(query.toLowerCase());
      if (item.children) {
        // Check if any child matches
        const childrenMatches = filterItems(item.children, query);
        return matches || childrenMatches.length > 0;
      }
      return matches;
    });
  };

  const renderMenuItems = (items, level = 0) => {
    return items.flatMap((item) => {
      const isVisible = item.name.toLowerCase().includes(searchValue.toLowerCase());
      const children = item.children ? renderMenuItems(item.children, level + 1) : [];

      // Only render items that match or have matching children
      if (isVisible || children.length > 0) {
        return (
          <React.Fragment key={item._id}>
            <MenuItem value={item._id} style={{ paddingLeft: `${level * 20}px` }} onClick={() => handleSelection(item._id)}>
              <Checkbox checked={autoCompleteProps?.value?.includes(item._id)} />
              <ListItemText primary={item.name} />
            </MenuItem>
            {children}
          </React.Fragment>
        );
      }
      return null;
    });
  };

  const getSelectedItemNames = (items = autoCompleteProps.options) => {
    let names = [];
    const searchItems = (items) => {
      items?.forEach((item) => {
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

  const selectedItemNames = getSelectedItemNames();

  const filteredOptions = filterItems(autoCompleteProps.options, searchValue);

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
              <ClickAwayListener onClickAway={handleClose}>
                <Box>
                  <CardContent>
                    {/* Custom Box for Chips and Search Input */}
                    <Box display="flex" flexDirection="column">
                      {/* Render selected items as chips */}
                      <Box display="flex" flexWrap="wrap" mb={1}>
                        {selectedItemNames.map((name) => (
                          <Chip key={name} label={name} onDelete={() => handleSelection(name)} sx={{ mr: 0.5, mb: 0.5 }} />
                        ))}
                      </Box>

                      <TextField
                        size="small"
                        fullWidth
                        placeholder="Search"
                        value={searchValue}
                        onFocus={handleTextFieldFocus}
                        onChange={(e) => setSearchValue(e.target.value)}
                        ref={textFieldRef}
                        slotProps={{
                          input: {
                            endAdornment: (
                              <InputAdornment>
                                {loading ? (
                                  <CircularProgress />
                                ) : (
                                  <Box display={'flex'} sx={{ height: '100%' }} alignItems={'center'}>
                                    {autoCompleteProps.value.length > 0 && (
                                      <IconButton size="small" onClick={handleClearSelection}>
                                        <ClearIcon />
                                      </IconButton>
                                    )}
                                    <IconButton size="small" onClick={handleTextFieldFocus}>
                                      <ArrowDropDownIcon />
                                    </IconButton>
                                  </Box>
                                )}
                              </InputAdornment>
                            )
                          }
                        }}
                      />
                    </Box>
                  </CardContent>

                  {/* Second Menu */}
                  <Popper
                    open={secondMenuOpen}
                    anchorEl={textFieldRef.current}
                    role={undefined}
                    placement="bottom-start"
                    transition
                    disablePortal
                    sx={{
                      minWidth: minWidth || '400px',
                      maxWidth: maxWidth || '400px'
                    }}
                  >
                    {({ TransitionProps, placement }) => (
                      <Grow
                        {...TransitionProps}
                        style={{
                          transformOrigin: placement === 'bottom-start' ? 'left top' : 'left bottom'
                        }}
                      >
                        <Paper elevation={4} sx={{ p: 0.5 }}>
                          <Box sx={{ maxHeight: 300, overflow: 'auto' }}>
                            <ClickAwayListener onClickAway={handleSecondMenuClose}>
                              <Box>{renderMenuItems(filteredOptions)}</Box>
                            </ClickAwayListener>
                          </Box>
                        </Paper>
                      </Grow>
                    )}
                  </Popper>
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
