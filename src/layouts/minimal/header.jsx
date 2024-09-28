import React from 'react';

// @mui
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { useScrollTrigger } from '@mui/material';

// styled
import { StyledHeader } from './styles';
import { Heading } from 'components/heading';

// @icons
import { IconX } from '@tabler/icons-react';
import Show from 'components/utils/show';

function MinimalHeader({ heading, onClose, onCancel, onSave, createBtnCaption = 'Save', cancelBtnCaption = 'Cancel', showActionBtns }) {
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 10
  });
  function handleCancel() {
    if (!onCancel) {
      onClose();
      return;
    }
    onCancel();
  }
  return (
    <StyledHeader sx={{ boxShadow: trigger ? 'rgba(100, 100, 111, 0.2) 16px 20px 29px' : 0 }}>
      <Stack direction={'row'} alignItems={'center'} justifyContent={'space-between'} gap={1} width={'100%'}>
        <Stack direction={'row'} alignItems={'center'} flex={1} gap={1}>
          <Box>
            <IconButton color="primary" onClick={onClose}>
              <IconX />
            </IconButton>
          </Box>
          <Divider orientation="vertical" />
          <Heading>{heading}</Heading>
        </Stack>
        <Show.When isTrue={showActionBtns}>
          <Stack direction={'row'} alignItems={'center'} gap={1}>
            <Button onClick={handleCancel} variant="outlined">
              {cancelBtnCaption}
            </Button>
            <Button onClick={onSave} variant="contained" type="submit">
              {createBtnCaption}
            </Button>
          </Stack>
        </Show.When>
      </Stack>
    </StyledHeader>
  );
}

export default MinimalHeader;
