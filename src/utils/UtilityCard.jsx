import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';

const UtilityCard = ({
  icon,
  title,
  description,
  count,
  sx = {}
}) => {
  return (
    <Card
      variant="outlined"
      sx={{
        borderRadius: "8px",
        paddingInline: 1,
        marginBlock: 'auto',
        height: '100px',
        paddingInline: '16px',
        
        ...sx
      }}
    >
      <CardContent
        sx={{
          display: 'flex',
          alignItems: 'center',
          marginTop: '12px',
          justifyContent: 'space-between',
          gap: '12px',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            flex: 1,
            minWidth: 0, // Must have for ellipsis to work inside
          }}
        >
          <Box>{icon}</Box>

          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              minWidth: 0,
              flex: 1, // Allow it to take available space
            }}
          >
            <Typography
              variant="body1"
              noWrap
              sx={{
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {title}
            </Typography>

            <Typography
              variant="caption"
              color="text.secondary"
              noWrap
              sx={{
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {description}
            </Typography>
          </Box>
        </Box>

        <Typography
          variant="h4"
          fontWeight={500}
          color='primary'
          gutterBottom
          sx={{
            flexShrink: 0,
          }}
        >
          {count}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default UtilityCard;
