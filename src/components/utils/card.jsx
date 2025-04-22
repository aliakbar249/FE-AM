import React from 'react';
import { Card, CardContent, Typography, Box, CircularProgress } from '@mui/material';
import { useTheme } from '@mui/material/styles';

const UtilityCard = ({ onClick, icon, title, description, count, isLoading = true }) => {
  const theme = useTheme();

  const coloredIcon = React.isValidElement(icon) ? React.cloneElement(icon, { color: theme.palette.text.primary }) : null;

  return (
    <Card
      onClick={onClick}
      variant="outlined"
      sx={{
        borderRadius: '8px',
        paddingInline: 1,
        marginBlock: 'auto',
        height: '100px',
        paddingInline: '16px',
        cursor: 'pointer'
      }}
    >
      <CardContent
        sx={{
          display: 'flex',
          alignItems: 'center',
          marginTop: '12px',
          justifyContent: 'space-between',
          gap: '12px'
        }}
      >
        {isLoading ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
              height: '100%'
            }}
          >
            <CircularProgress
              size={34}
              color="primary"
            />
          </Box>
        ) : (
          <>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                flex: 1,
                minWidth: 0
              }}
            >
              <Box>{coloredIcon}</Box>

              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  minWidth: 0,
                  flex: 1
                }}
              >
                <Typography
                  variant="body1"
                  color="text.primary"
                  noWrap
                  sx={{
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {title}
                </Typography>

                <Typography
                  variant="caption"
                  color="text.secondary"
                  noWrap
                  sx={{
                    pl: '1px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    fontSize: '0.8rem'
                  }}
                >
                  {description}
                </Typography>
              </Box>
            </Box>

            <Typography
              variant="h4"
              fontWeight={500}
              color="primary"
              gutterBottom
              sx={{
                flexShrink: 0,
                fontSize: '2rem'
              }}
            >
              {count}
            </Typography>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default UtilityCard;
