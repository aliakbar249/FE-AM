/**
 * Custom quantity filter component for receipt page
 * 
 * Created as a separate component instead of modifying the default MultiSelectWithPopper
 * REASON:
 The receipt page requires specific quantity filtering functionality that differs from
 the default component's behavior
 The default MultiSelectWithPopper is used across multiple pages and modifying it
 could affect other parts of the application
 */

 import React, { useState } from 'react';

 // @mui
 import Button from '@mui/material/Button';
 import Popper from '@mui/material/Popper';
 import Paper from '@mui/material/Paper';
 import ClickAwayListener from '@mui/material/ClickAwayListener';
 import Grow from '@mui/material/Grow';
 import CardContent from '@mui/material/CardContent';
 import Box from '@mui/material/Box';
 import TextField from '@mui/material/TextField';
 import MenuItem from '@mui/material/MenuItem';
 import Chip from '@mui/material/Chip';
 import IconButton from '@mui/material/IconButton';
 import InputAdornment from '@mui/material/InputAdornment';
 
 // @icons
 import { IconPackage } from '@tabler/icons-react';
 import ClearIcon from '@mui/icons-material/Clear';
 import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
 
 const quantityRanges = [
   { _id: '0-5', name: '0 - 5' },
   { _id: '6-10', name: '6 - 10' },
   { _id: '11-20', name: '11 - 20' },
   { _id: '21-50', name: '21 - 50' },
   { _id: '51-100', name: '51 - 100' },
   { _id: '100+', name: '100+' }
 ];
 
 const QuantityFilter = ({ value, onChange }) => {
   const [open, setOpen] = useState(false);
   const [searchValue, setSearchValue] = useState('');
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
     onChange('');
     setSearchValue('');
   };
 
   const handleRangeSelect = (rangeId) => {
     onChange(rangeId);
     setOpen(false);
   };
 
   const handleSearchChange = (event) => {
     const newValue = event.target.value;
     setSearchValue(newValue);
 
     if (newValue === '') {
       onChange('');
       return;
     }
 
     const numValue = parseInt(newValue);
     if (!isNaN(numValue) && numValue >= 0) {
       onChange(`exact-${numValue}`);
     }
   };
 
   return (
     <>
       <Button
         size="small"
         disableRipple
         variant="outlined"
         ref={anchorRef}
         aria-controls={open ? 'menu' : undefined}
         aria-expanded={open ? 'true' : undefined}
         aria-haspopup="true"
         onClick={handleToggle}
         startIcon={<IconPackage />}
         endIcon={value && <Chip label={1} size="small" color="primary" />}
       >
         Total Stock
       </Button>
 
       <Popper
         open={open}
         anchorEl={anchorRef.current}
         role={undefined}
         placement="bottom-start"
         transition
         disablePortal
         sx={{ minWidth: '400px', maxWidth: '400px', zIndex: 10 }}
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
                     <Box display="flex" flexDirection="column">
                       <TextField
                         size="small"
                         fullWidth
                         placeholder="Search or type quantity"
                         value={searchValue}
                         onChange={handleSearchChange}
                         autoFocus
                         inputProps={{
                           type: 'number'
                         }}
                         InputProps={{
                           endAdornment: (
                             <InputAdornment>
                               {value && (
                                 <IconButton size="small" onClick={handleClearSelection}>
                                   <ClearIcon />
                                 </IconButton>
                               )}
                               <IconButton size="small">
                                 <ArrowDropDownIcon />
                               </IconButton>
                             </InputAdornment>
                           )
                         }}
                       />
                     </Box>
                   </CardContent>
 
                   <Box sx={{ maxHeight: 300, overflow: 'auto', p: 1 }}>
                     {quantityRanges.map((range) => (
                       <MenuItem key={range._id} onClick={() => handleRangeSelect(range._id)} selected={value === range._id}>
                         {range.name}
                       </MenuItem>
                     ))}
                   </Box>
                 </Box>
               </ClickAwayListener>
             </Paper>
           </Grow>
         )}
       </Popper>
     </>
   );
 };
 
 export default QuantityFilter;
 