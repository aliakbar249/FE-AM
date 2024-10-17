import React from 'react';

// @mui
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Divider from '@mui/material/Divider';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

// styled
import { StyledHeader } from './styles';
import { Heading } from 'components/heading';

// @icons
import { IconArrowLeft } from '@tabler/icons-react';
import Show from 'components/utils/show';

function MinimalHeader({ heading, onClose, onCancel, onSave, createBtnCaption = 'Save', cancelBtnCaption = 'Cancel', showActionBtns }) {
  function handleCancel() {
    if (!onCancel) {
      onClose();
      return;
    }
    onCancel();
  }
  return (
    <StyledHeader>
      <Stack direction={'row'} alignItems={'center'} justifyContent={'space-between'} gap={1} width={'100%'}>
        <Stack direction={'row'} alignItems={'center'} flex={1} gap={1}>
          <Box>
            <IconButton color="primary" onClick={onClose}>
              <IconArrowLeft />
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
