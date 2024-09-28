import React from 'react';

import MuiModal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import CardContent from '@mui/material/CardContent';

import { IconX } from '@tabler/icons-react';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  borderRadius: 1,
  transform: 'translate(-50%, -50%)',
  width: '100%',
  maxWidth: 'md',
  bgcolor: 'background.paper',
  boxShadow: 24
};

const Modal = ({ open, onClose, ...props }) => {
  return (
    <>
      <MuiModal open={open} onClose={onClose} aria-labelledby="modal-title" aria-describedby="modal-description" {...props}>
        <Box sx={style}>
          <Stack direction={'row'} alignItems={'center'} justifyContent={'space-between'} py={1} px={2}>
            <Typography id="modal-title" variant="h6" component="h2">
              Modal Heading
            </Typography>
            <IconButton onClick={onClose}>
              <IconX />
            </IconButton>
          </Stack>
          <Divider />
          <CardContent>
            <Typography id="modal-description" sx={{ mt: 2 }}>
              This is the modal content.
            </Typography>
          </CardContent>
        </Box>
      </MuiModal>
    </>
  );
};

export default Modal;
