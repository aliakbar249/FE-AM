import React, { useState } from 'react';

// @mui
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Popper from '@mui/material/Popper';
import Paper from '@mui/material/Paper';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Grow from '@mui/material/Grow';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import CircularProgress from '@mui/material/CircularProgress';
import InputAdornment from '@mui/material/InputAdornment';
import Checkbox from '@mui/material/Checkbox';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';

// icons
import ClearIcon from '@mui/icons-material/Clear';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { IconChevronDown, IconChevronRight } from '@tabler/icons-react';

const DeepSingleSelect = ({ buttonProps, minWidth, maxWidth, autoCompleteProps, loading }) => {
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [openChildren, setOpenChildren] = useState({});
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
    autoCompleteProps.onChange(null, '');
    setSearchValue('');
  };

  const handleCheckboxChange = (id) => {
    const selectedItem = findItemById(autoCompleteProps.options, id);
    if (selectedItem) {
      autoCompleteProps.onChange(null, selectedItem);
      setOpen(false);
      setSearchValue('');
    }
  };

  const handleToggleChildren = (id, event) => {
    event.stopPropagation();
    setOpenChildren((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Helper function to find item by ID
  const findItemById = (items, id) => {
    if (!items || !Array.isArray(items)) return null;

    for (const item of items) {
      if (item._id === id) {
        return item;
      }
      if (item.children) {
        const found = findItemById(item.children, id);
        if (found) return found;
      }
    }
    return null;
  };

  // Helper function to get display name
  const getDisplayName = (item) => {
    return item?.name || item?.assetName || '';
  };

  // Function to find selected item name by ID
  const getSelectedItemName = (items, selectedId) => {
    if (!selectedId) return '';

    const selectedItem = findItemById(items, selectedId);
    return selectedItem ? getDisplayName(selectedItem) : '';
  };

  // Updated filtering function to properly handle parent-child relationships
  const filterItems = (items, query) => {
    if (!items || !Array.isArray(items)) return [];

    return items.filter((item) => {
      if (!item) return false;

      const displayName = getDisplayName(item);
      if (!displayName) return false;

      const matches = displayName.toLowerCase().includes(query.toLowerCase());
      const childrenMatches = item.children ? filterItems(item.children, query) : [];

      // If this item matches or has matching children, include it and its children
      if (matches || childrenMatches.length > 0) {
        return true;
      }
      return false;
    });
  };

  const renderMenuItems = (items, level = 0) => {
    if (!items || !Array.isArray(items)) return null;

    return items.map((item) => {
      if (!item) return null;

      const displayName = getDisplayName(item);
      if (!displayName) return null;

      const isVisible = searchValue
        ? displayName.toLowerCase().includes(searchValue.toLowerCase()) ||
          (item.children && item.children.some((child) => getDisplayName(child).toLowerCase().includes(searchValue.toLowerCase())))
        : true;

      if (!isVisible) return null;

      const isSelected = autoCompleteProps.value === item._id;

      return (
        <React.Fragment key={item._id}>
          <MenuItem
            value={item._id}
            style={{
              paddingLeft: `${level * 20 + 16}px`,
              paddingTop: 2,
              paddingBottom: 2
            }}
            onClick={(e) => {
              e.stopPropagation();
              handleCheckboxChange(item._id);
            }}
          >
            {item.children && item.children.length > 0 && (
              <IconButton size="small" onClick={(e) => handleToggleChildren(item._id, e)} sx={{ mr: 2 }}>
                {openChildren[item._id] ? <IconChevronDown /> : <IconChevronRight size={24} />}
              </IconButton>
            )}
            <ListItemIcon>
              <Checkbox
                checked={isSelected}
                edge="start"
                onChange={(e) => {
                  e.stopPropagation();
                  handleCheckboxChange(item._id);
                }}
              />
            </ListItemIcon>
            <ListItemText primary={displayName} />
          </MenuItem>
          {openChildren[item._id] && item.children && item.children.length > 0 && (
            <div style={{ paddingLeft: '20px' }}>{renderMenuItems(item.children, level + 1)}</div>
          )}
        </React.Fragment>
      );
    });
  };

  const filteredOptions = filterItems(autoCompleteProps.options, searchValue);

  return (
    <>
      <TextField
        size="small"
        fullWidth
        ref={anchorRef}
        onClick={handleToggle}
        value={open ? searchValue : getSelectedItemName(autoCompleteProps.options, autoCompleteProps.value)}
        onChange={(e) => {
          setSearchValue(e.target.value);
          if (!open) setOpen(true);
        }}

        variant="outlined"
        color="secondary"
        label={buttonProps.children}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              {loading ? (
                <CircularProgress size={20} />
              ) : (
                <Box display="flex" sx={{ height: '100%' }} alignItems="center">
                  {autoCompleteProps.value && (
                    <IconButton size="small" onClick={handleClearSelection}>
                      <ClearIcon />
                    </IconButton>
                  )}
                  <IconButton size="small">
                    <ArrowDropDownIcon />
                  </IconButton>
                </Box>
              )}
            </InputAdornment>
          )
        }}
        sx={{
          backgroundColor: '#EDF3F9',
          borderRadius: 1,
          boxShadow: 'inset -2px -2px 6px rgba(51, 31, 183, 0.2)',
          transition: 'box-shadow 0.3s ease',
          '& .MuiOutlinedInput-root': {
            height: '40px'
          }
        }}
      />

      <Popper
        open={open}
        anchorEl={anchorRef.current}
        role={undefined}
        placement="bottom-start"
        transition
        // disablePortal
        sx={{ width: anchorRef.current?.offsetWidth, zIndex: 999 }}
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
                <Box sx={{ maxHeight: '310px', overflowY: 'auto' }}>{renderMenuItems(filteredOptions)}</Box>
              </ClickAwayListener>
            </Paper>
          </Grow>
        )}
      </Popper>
    </>
  );
};

export default DeepSingleSelect;
