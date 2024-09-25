import React, { useMemo, useState } from 'react';

// @mui
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';

// @project
import RawLanguages from 'utils/languages.json';

// @icons
import { IconLanguage } from '@tabler/icons-react';
import List from 'components/utils/list';

// Custom debounce hook
import useDebounce from 'hooks/useDebounce'; // Assuming the hook is stored in hooks folder

const LanguageSelector = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  // Use debounced search term with a delay of 300ms
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const languageList = useMemo(() => {
    return Object.keys(RawLanguages).filter((lang) => RawLanguages[lang].name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()));
  }, [debouncedSearchTerm]);

  return (
    <div>
      <Tooltip title='Language'>
        <IconButton
          id='language-button'
          aria-controls={open ? 'language-menu' : undefined}
          aria-haspopup='true'
          aria-expanded={open ? 'true' : undefined}
          onClick={handleClick}
        >
          <IconLanguage />
        </IconButton>
      </Tooltip>
      <Menu
        id='language-menu'
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': 'language-button',
        }}
        slotProps={{
          paper: {
            style: {
              maxHeight: 340,
              // width: '20ch',
            },
          },
        }}
      >
        {/* Filter input */}
        <MenuItem disableRipple>
          <TextField variant='standard' placeholder='Search language' fullWidth value={searchTerm} onChange={handleSearchChange} />
        </MenuItem>

        {/* Filtered language list */}
        <List
          data={languageList}
          getKey={(lang) => lang}
          getItem={(lang) => (
            <MenuItem key={lang} onClick={() => handleClose(lang)}>
              {RawLanguages[lang].nativeName}
            </MenuItem>
          )}
        />
      </Menu>
    </div>
  );
};

export default LanguageSelector;
