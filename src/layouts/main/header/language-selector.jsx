import React, { useState } from 'react';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';
import { useAutocomplete } from '@mui/material';
import PerfectScrollbar from 'react-perfect-scrollbar';

// @icons
import { IconLanguage } from '@tabler/icons-react';

import languages from 'utils/languages.json';

const LanguageSelector = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (lang) => {
    if (lang) {
      console.log('Selected language: ', lang);
    }
    setAnchorEl(null);
  };

  const { getInputProps, getListboxProps, getOptionProps, groupedOptions, inputValue } = useAutocomplete({
    options: languages,
    getOptionLabel: (option) => `${option.name}(${option.native})`,
    getOptionKey: (option) => option.native,
    onChange: (event, newValue) => {
      if (newValue) {
        handleClose(newValue.code);
      }
    },
    filterOptions: (options, state) => {
      return options.filter((option) => option.name.toLowerCase().includes(state.inputValue.toLowerCase()));
    }
  });

  return (
    <div>
      <Tooltip title="Language">
        <IconButton
          id="language-button"
          aria-controls={open ? 'language-menu' : undefined}
          aria-haspopup="true"
          aria-expanded={open ? 'true' : undefined}
          onClick={handleClick}
        >
          <IconLanguage />
        </IconButton>
      </Tooltip>

      <Menu
        id="language-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={() => handleClose(null)}
        MenuListProps={{
          'aria-labelledby': 'language-button'
        }}
        slotProps={{
          paper: {
            style: {
              maxHeight: 340,
              width: 300
            }
          }
        }}
      >
        {/* Search input */}
        <MenuItem disableRipple>
          <TextField variant="outlined" size="small" placeholder="Search language" fullWidth autoFocus {...getInputProps()} />
        </MenuItem>

        {/* Language options list */}
        <div>
          <PerfectScrollbar style={{ maxHeight: 200, overflow: 'auto' }}>
            <ul {...getListboxProps()} style={{ listStyle: 'none', padding: 0 }}>
              {groupedOptions.length === 0 && inputValue === '' ? (
                languages.map((option, index) => (
                  <MenuItem
                    key={option.code} // Extract key separately
                    {...getOptionProps({ option, index })}
                  >
                    {option.name} ({option.native})
                  </MenuItem>
                ))
              ) : groupedOptions.length === 0 ? (
                <MenuItem disabled>No languages found</MenuItem>
              ) : (
                groupedOptions.map((option, index) => (
                  <MenuItem
                    key={option.code} // Fix: key applied directly
                    {...getOptionProps({ option, index })}
                  >
                    {option.name} ({option.native})
                  </MenuItem>
                ))
              )}
            </ul>
          </PerfectScrollbar>
        </div>
      </Menu>
    </div>
  );
};

export default LanguageSelector;
