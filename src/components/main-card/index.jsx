import React from 'react';

// @mui
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Divider from '@mui/material/Divider';

const MainCard = ({ children, header, footer }) => {
  return (
    <Card>
      <CardContent>{header}</CardContent>
      <Divider />
      <CardContent>{children}</CardContent>

      {footer && (
        <>
          <Divider />
          <CardContent>{footer}</CardContent>
        </>
      )}
    </Card>
  );
};

export default MainCard;
